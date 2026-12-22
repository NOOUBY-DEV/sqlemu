/* Shared SQLite engine state */
let sql_module = null;
let db_instance = null;
let engine_init_promise = null;




/* Default 2-table dataset exercising INTEGER, TEXT, REAL, NUMERIC, and BLOB */
const DEFAULT_CUSTOM_DATA = [
        "# Default HKDSE ICT dataset (2 tables, all supported types)",
        "@table students",
        "student_id:INTEGER:PK | full_name:TEXT | class_code:TEXT | avatar_blob:BLOB",
        "101 | Chan, Tai Man | 4A | 89504E47",
        "102 | Lee, Siu Ming | 4A | NULL",
        "103 | Wong, Ka Yan | 4B | 494433",
        "",
        "@table exam_records",
        "record_id:INTEGER:PK | student_id:INTEGER:FK(students.student_id) | subject_name:TEXT | score:REAL | weighting:NUMERIC",
        "1 | 101 | ICT | 88.5 | 0.50",
        "2 | 101 | M2 | 91.0 | 0.50",
        "3 | 102 | ICT | NULL | 0.50",
        "4 | 103 | ICT | 79.5 | 0.50",
        "5 | 103 | M2 | 84.0 | 0.50"
].join("\n");




/* Initialize sql.js WASM engine once and reuse the in-memory database */
async function init_sql_engine()
{
        if (db_instance)
        {
                return db_instance;
        }

        if (engine_init_promise)
        {
                return engine_init_promise;
        }

        if (typeof initSqlJs !== "function")
        {
                throw new Error("sql.js not loaded: missing initSqlJs");
        }




        /* Single-flight promise prevents race conditions between load and run */
        engine_init_promise = (async function ()
        {
                sql_module = await initSqlJs();
                db_instance = new sql_module.Database();
                db_instance.run("PRAGMA foreign_keys = ON;");
                return db_instance;
        })();


        try
        {
                return await engine_init_promise;
        }
        finally
        {
                engine_init_promise = null;
        }
}




/* Load the embedded 2-table dataset into SQLite */
async function seed_default_data()
{
        return parse_and_load_custom_data(DEFAULT_CUSTOM_DATA);
}




/* Escape single quotes for SQLite string literals in PRAGMA/master queries */
function escape_sql_string(raw_name)
{
        return String(raw_name).replace(/'/g, "''");
}




/* Read all user tables, column declared types, and current rows from SQLite */
async function snapshot_database_tables()
{
        const db = await init_sql_engine();
        const master = db.exec(
                "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC;"
        );

        if (!master || master.length === 0)
        {
                return [];
        }

        const table_names = master[0].values.map(function (row)
        {
                return String(row[0]);
        });
        const snapshots = [];

        for (let i = 0; i < table_names.length; i++)
        {
                const tbl_name = table_names[i];
                const pragma_rows = db.exec("PRAGMA table_info('" + escape_sql_string(tbl_name) + "');");
                const col_types = {};
                const columns = [];

                if (pragma_rows && pragma_rows.length > 0)
                {
                        for (let c = 0; c < pragma_rows[0].values.length; c++)
                        {
                                const info = pragma_rows[0].values[c];
                                const col_name = String(info[1]);
                                const col_type = String(info[2] || "").toUpperCase();
                                columns.push(col_name);
                                col_types[col_name] = col_type;
                        }
                }

                const data_res = db.exec("SELECT * FROM " + tbl_name + ";");
                const rows = data_res && data_res.length > 0 ? data_res[0].values : [];

                snapshots.push({
                        name: tbl_name,
                        columns: columns.length > 0 ? columns : (data_res && data_res[0] ? data_res[0].columns : []),
                        col_types: col_types,
                        rows: rows
                });
        }

        return snapshots;
}




/* Big parser: validate custom format, catch syntax/type/FK errors, and load SQLite */
async function parse_and_load_custom_data(raw_text)
{
        const IDENT_REGEX = /^[A-Za-z_][A-Za-z0-9_]*$/;
        const ALLOWED_TYPES = ["INTEGER", "TEXT", "REAL", "NUMERIC", "BLOB"];
        const FK_REGEX = /^FK\((.+)\)$/i;




        if (typeof raw_text !== "string" || raw_text.trim() === "")
        {
                throw new Error("data input is empty");
        }


        const lines = raw_text.split(/\r?\n/);
        const tables = [];
        const table_map = {};
        const errors = [];

        let current_table = null;
        let expecting_schema = false;




        /* Pass 1: parse headers, column specs, modifiers, and typed rows */
        for (let i = 0; i < lines.length; i++)
        {
                const line_no = i + 1;
                const trimmed = lines[i].trim();


                if (trimmed === "" || trimmed.startsWith("#"))
                {
                        continue;
                }


                if (trimmed.startsWith("@table"))
                {
                        const parts = trimmed.split(/\s+/);


                        if (parts.length !== 2 || !IDENT_REGEX.test(parts[1]))
                        {
                                errors.push("line " + line_no + ": invalid @table header '" + trimmed + "'");
                                current_table = null;
                                expecting_schema = false;
                                continue;
                        }


                        const table_name = parts[1];

                        if (table_map[table_name])
                        {
                                errors.push("line " + line_no + ": duplicate table '" + table_name + "'");
                        }


                        current_table = {
                                name: table_name,
                                line_no: line_no,
                                columns: [],
                                col_names: {},
                                rows: []
                        };
                        tables.push(current_table);
                        table_map[table_name] = current_table;
                        expecting_schema = true;
                        continue;
                }


                if (!current_table)
                {
                        errors.push("line " + line_no + ": data found before any @table header");
                        continue;
                }


                if (expecting_schema)
                {
                        const raw_cols = trimmed.split("|");
                        const parsed_cols = [];


                        for (let c = 0; c < raw_cols.length; c++)
                        {
                                const raw_spec = raw_cols[c].trim();
                                const spec_parts = raw_spec.split(":");


                                if (spec_parts.length < 2)
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "]: invalid column spec '" + raw_spec + "'");
                                        continue;
                                }


                                const col_name = spec_parts[0].trim();
                                const col_type = spec_parts[1].trim().toUpperCase();


                                if (!IDENT_REGEX.test(col_name))
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "]: invalid column name '" + col_name + "'");
                                        continue;
                                }

                                if (current_table.col_names[col_name])
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "]: duplicate column '" + col_name + "'");
                                        continue;
                                }

                                if (ALLOWED_TYPES.indexOf(col_type) === -1)
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "]: unsupported type '" + spec_parts[1].trim() + "'");
                                        continue;
                                }


                                let is_pk = false;
                                let is_unique = false;
                                let fk_ref = null;
                                let mod_ok = true;


                                for (let m = 2; m < spec_parts.length; m++)
                                {
                                        const raw_mod = spec_parts[m].trim();
                                        const upper_mod = raw_mod.toUpperCase();
                                        const fk_match = raw_mod.match(FK_REGEX);


                                        if (upper_mod === "PK")
                                        {
                                                is_pk = true;
                                        }
                                        else if (upper_mod === "UNIQUE")
                                        {
                                                is_unique = true;
                                        }
                                        else if (fk_match)
                                        {
                                                const target_parts = fk_match[1].split(".");

                                                if (
                                                        target_parts.length !== 2 ||
                                                        !IDENT_REGEX.test(target_parts[0].trim()) ||
                                                        !IDENT_REGEX.test(target_parts[1].trim())
                                                )
                                                {
                                                        errors.push("line " + line_no + " [" + current_table.name + "." + col_name + "]: invalid FK target '" + raw_mod + "'");
                                                        mod_ok = false;
                                                }
                                                else
                                                {
                                                        fk_ref = {
                                                                table: target_parts[0].trim(),
                                                                column: target_parts[1].trim()
                                                        };
                                                }
                                        }
                                        else if (raw_mod !== "")
                                        {
                                                errors.push("line " + line_no + " [" + current_table.name + "." + col_name + "]: unknown modifier '" + raw_mod + "'");
                                                mod_ok = false;
                                        }
                                }


                                if (!mod_ok)
                                {
                                        continue;
                                }


                                let sql_def = col_name + " " + col_type;

                                if (is_pk)
                                {
                                        sql_def += " PRIMARY KEY";
                                }

                                if (is_unique)
                                {
                                        sql_def += " UNIQUE";
                                }

                                if (fk_ref)
                                {
                                        sql_def += " REFERENCES " + fk_ref.table + "(" + fk_ref.column + ")";
                                }


                                parsed_cols.push({
                                        name: col_name,
                                        type: col_type,
                                        pk: is_pk,
                                        unique: is_unique,
                                        fk: fk_ref,
                                        sql_def: sql_def
                                });
                                current_table.col_names[col_name] = true;
                        }


                        if (parsed_cols.length === 0)
                        {
                                errors.push("line " + line_no + " [" + current_table.name + "]: table has no valid columns");
                        }


                        current_table.columns = parsed_cols;
                        expecting_schema = false;
                        continue;
                }


                if (current_table.columns.length === 0)
                {
                        continue;
                }


                const raw_cells = trimmed.split("|");

                if (raw_cells.length !== current_table.columns.length)
                {
                        errors.push(
                                "line " + line_no + " [" + current_table.name + "]: expected " +
                                current_table.columns.length + " columns, got " + raw_cells.length
                        );
                        continue;
                }


                const bound_row = [];
                let row_ok = true;


                for (let c = 0; c < raw_cells.length; c++)
                {
                        const col = current_table.columns[c];
                        const cell = raw_cells[c].trim();


                        if (cell === "" || cell.toUpperCase() === "NULL")
                        {
                                if (col.pk)
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "." + col.name + "]: PRIMARY KEY cannot be NULL");
                                        row_ok = false;
                                }

                                bound_row.push(null);
                                continue;
                        }


                        if (col.type === "INTEGER")
                        {
                                const num = Number(cell);

                                if (!Number.isInteger(num))
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "." + col.name + "]: expected INTEGER, got '" + cell + "'");
                                        row_ok = false;
                                }

                                bound_row.push(num);
                        }
                        else if (col.type === "REAL" || col.type === "NUMERIC")
                        {
                                const num = Number(cell);

                                if (!Number.isFinite(num))
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "." + col.name + "]: expected number, got '" + cell + "'");
                                        row_ok = false;
                                }

                                bound_row.push(num);
                        }
                        else if (col.type === "BLOB")
                        {
                                const clean_hex = cell.replace(/^0x/i, "");

                                if (!/^[0-9A-Fa-f]+$/.test(clean_hex) || clean_hex.length % 2 !== 0)
                                {
                                        errors.push("line " + line_no + " [" + current_table.name + "." + col.name + "]: expected even hex bytes for BLOB, got '" + cell + "'");
                                        row_ok = false;
                                        continue;
                                }

                                const bytes = new Uint8Array(clean_hex.length / 2);

                                for (let b = 0; b < bytes.length; b++)
                                {
                                        bytes[b] = parseInt(clean_hex.slice(b * 2, b * 2 + 2), 16);
                                }

                                bound_row.push(bytes);
                        }
                        else
                        {
                                bound_row.push(cell);
                        }
                }


                if (row_ok)
                {
                        current_table.rows.push({
                                line_no: line_no,
                                values: bound_row
                        });
                }
        }


        if (tables.length === 0)
        {
                errors.push("no @table blocks found");
        }




        /* Pass 2: verify foreign key targets exist in parsed schema */
        for (let t = 0; t < tables.length; t++)
        {
                const tbl = tables[t];

                for (let c = 0; c < tbl.columns.length; c++)
                {
                        const col = tbl.columns[c];

                        if (!col.fk)
                        {
                                continue;
                        }

                        const target_tbl = table_map[col.fk.table];

                        if (!target_tbl)
                        {
                                errors.push("line " + tbl.line_no + " [" + tbl.name + "." + col.name + "]: FK references missing table '" + col.fk.table + "'");
                        }
                        else if (!target_tbl.col_names[col.fk.column])
                        {
                                errors.push("line " + tbl.line_no + " [" + tbl.name + "." + col.name + "]: FK references missing column '" + col.fk.table + "." + col.fk.column + "'");
                        }
                }
        }


        if (errors.length > 0)
        {
                throw new Error(errors.join("\n"));
        }




        /* Pass 3: rebuild SQLite in-memory database and bind all rows */
        const db = await init_sql_engine();
        db.run("PRAGMA foreign_keys = OFF;");


        const existing = db.exec("SELECT name FROM sqlite_master WHERE type = 'table';");

        if (existing.length > 0)
        {
                const table_names = existing[0].values;

                for (let i = 0; i < table_names.length; i++)
                {
                        db.run("DROP TABLE IF EXISTS " + table_names[i][0] + ";");
                }
        }


        for (let t = 0; t < tables.length; t++)
        {
                const tbl = tables[t];
                const defs = tbl.columns.map(function (col)
                {
                        return col.sql_def;
                });

                db.run("CREATE TABLE " + tbl.name + " (" + defs.join(", ") + ");");
        }


        let total_rows = 0;

        for (let t = 0; t < tables.length; t++)
        {
                const tbl = tables[t];
                const placeholders = tbl.columns.map(function ()
                {
                        return "?";
                });
                const sql_insert = "INSERT INTO " + tbl.name + " VALUES (" + placeholders.join(", ") + ");";
                const stmt = db.prepare(sql_insert);
                let active_line_no = tbl.line_no;


                try
                {
                        for (let r = 0; r < tbl.rows.length; r++)
                        {
                                active_line_no = tbl.rows[r].line_no;
                                stmt.run(tbl.rows[r].values);
                                total_rows++;
                        }
                }
                catch (insert_err)
                {
                        const msg = insert_err && insert_err.message ? insert_err.message : String(insert_err);
                        throw new Error("line " + active_line_no + " [" + tbl.name + "]: " + msg);
                }
                finally
                {
                        stmt.free();
                }
        }


        db.run("PRAGMA foreign_keys = ON;");

        return {
                table_count: tables.length,
                row_count: total_rows
        };
}




/* Run raw SQL against the in-memory SQLite database */
async function run_sql_query(sql_text)
{
        const trimmed = sql_text.trim();

        if (!trimmed)
        {
                return [];
        }

        const db = await init_sql_engine();
        return db.exec(trimmed);
}
