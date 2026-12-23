/* Shared DOM element IDs and storage keys */
const TAB_CODE_ID = "tab_code";
const TAB_DB_ID = "tab_db";
const TAB_DATA_ID = "tab_data";
const TAB_DOCS_ID = "tab_docs";
const TAB_AI_ID = "tab_ai";
const LANG_TOGGLE_BTN_ID = "btn_toggle_lang";
const PANEL_CODE_ID = "panel_code";
const PANEL_DB_ID = "panel_db";
const PANEL_DATA_ID = "panel_data";
const PANEL_DOCS_ID = "panel_docs";
const PANEL_AI_ID = "panel_ai";

const SQL_INPUT_ID = "sql_input_area";
const SQL_HIGHLIGHT_CODE_ID = "sql_highlight_code";
const SQL_HIGHLIGHT_LAYER_ID = "sql_highlight_layer";
const SQL_LINE_NUMBERS_ID = "sql_line_numbers";
const SQL_RUN_BTN_ID = "btn_run_sql";
const SQL_OUTPUT_PANEL_ID = "sql_output_panel";
const SQL_OUTPUT_TABLE_ID = "sql_output_table";
const SQL_COPY_MD_BTN_ID = "btn_copy_markdown";
const STORAGE_SQL_KEY = "sqlemu_sql_query_v1";

const DB_REFRESH_BTN_ID = "btn_refresh_db";
const DB_META_ID = "db_preview_meta";
const DB_TABLES_CONTAINER_ID = "db_tables_container";

const DATA_DEFAULT_LAYER_ID = "data_default_layer";
const DATA_INPUT_ID = "data_input_area";
const DATA_LOAD_BTN_ID = "btn_load_data";
const DATA_RESET_BTN_ID = "btn_reset_data";
const DATA_OUTPUT_BOX_ID = "data_output_box";
const STORAGE_DATA_KEY = "sqlemu_custom_data_v1";

const AI_INTRO_ID = "ai_intro_text";
const AI_PROMPT_BOX_ID = "ai_prompt_box";
const AI_COPY_BTN_ID = "btn_copy_prompt";

const PREVIEW_MAX_ROWS = 5;
const DEFAULT_SQL_QUERY = "SELECT * FROM students;";
const SQL_INDENT_UNIT = "    ";
const SQL_AUTO_CLOSE_PAIRS = {
        "(": ")",
        "[": "]",
        "{": "}",
        "'": "'",
        '"': '"',
        "`": "`"
};

const DEFAULT_DATA_PLACEHOLDER = [
        "@table students",
        "student_id:INTEGER:PK | full_name:TEXT | class_name:TEXT",
        "101 | Chan Tai Man | 4A",
        "102 | Wong Siu Ming | 4A",
        "103 | Lee Wing Yee | 4B",
        "",
        "@table exam_records",
        "record_id:INTEGER:PK | student_id:INTEGER:FK(students.student_id) | subject:TEXT | score:REAL",
        "1 | 101 | ICT | 88.5",
        "2 | 102 | ICT | 74.0",
        "3 | 103 | ICT | NULL"
].join("\n");

const SQL_KEYWORD_UPPER_REGEX = /\b(WITH|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|ADD|JOIN|INNER|LEFT|RIGHT|CROSS|ON|AS|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|ORDER|BY|ASC|DESC|GROUP|HAVING|LIMIT|OFFSET|DISTINCT|UNION|ALL|CASE|WHEN|THEN|ELSE|END|PRIMARY|KEY|FOREIGN|REFERENCES|INTEGER|TEXT|REAL|BLOB|DEFAULT|UNIQUE|CHECK|EXISTS|AUTOINCREMENT|PRAGMA)\b/gi;
const SQL_FUNCTION_UPPER_REGEX = /\b(COUNT|SUM|AVG|MIN|MAX|ROUND|LOWER|UPPER|LENGTH|SUBSTR|COALESCE|IFNULL|TYPEOF|ABS)(?=\s*\()/gi;




/* Bilingual UI strings (en / zh-Hant) */
const I18N = {
        en: {
                page_title: "sql_simulator",
                workspace_aria: "workspace_tabs",
                tab_code: "code",
                tab_db: "preview",
                tab_data: "import data",
                tab_docs: "documentation",
                tab_ai: "ai",
                lang_toggle: "切換至中文",
                run_sql: "run",
                refresh_db: "refresh",
                copy_markdown: "copy as markdown",
                copied_markdown: "copied markdown",
                copy_failed: "copy failed",
                copy_prompt: "copy prompt",
                copied_prompt: "copied prompt",
                load_data: "load",
                reset_data: "reset all",
                sql_placeholder: "-- write sqlite query here",
                data_placeholder: DEFAULT_DATA_PLACEHOLDER,
                waiting_for_load: "waiting for load",
                ready_col: "status",
                ready_val: "ready",
                ok_zero_sets: "ok (0 result sets)",
                error_col: "error",
                no_tables_preview: "no tables in database",
                db_meta_summary: function (table_count, row_count)
                {
                        return table_count + " table(s), " + row_count + " row(s)";
                },
                row_count_label: function (row_count)
                {
                        return row_count + " row(s)";
                },
                ai_intro: "paste this prompt into ai if you want practice questions and output checks.",
                ai_prompt: [
                        "You are helping me practice SQLite for HKDSE ICT using a custom SQL simulator.",
                        "",
                        "1. Custom data format (for the import data tab):",
                        "- Comments start with #.",
                        "- Tables start with @table <name>.",
                        "- Next line defines columns separated by | using name:TYPE and optional modifiers.",
                        "- Allowed types: INTEGER, TEXT, REAL, NUMERIC, BLOB.",
                        "- Allowed modifiers: PK, UNIQUE, FK(table.column).",
                        "- Rows below use | between values. Use NULL or leave blank for null. BLOB uses even hex bytes.",
                        "",
                        "2. SQL output format (for the code tab):",
                        "- Runs real SQLite queries (WITH, JOIN, GROUP BY, HAVING, CASE, aggregates, window functions).",
                        "- Renders a table with column headers and NULL for null values.",
                        "- Copy as markdown outputs a pipe table with header, separator row, and padded cells.",
                        "",
                        "Task: Give me a 2-table custom dataset, one SQLite question, and check my pasted Markdown output after I answer."
                ].join("\n"),
                loaded_summary: function (table_count, row_count)
                {
                        return "loaded " + table_count + " table(s), " + row_count + " row(s)";
                },
                reset_summary: "reset to default dataset and starter SQL query",
                syntax_error_prefix: "syntax error:\n",
                err_lbl_hint: "hint",
                hint_no_table: "Check the preview or import data tab to verify the @table name and click load.",
                hint_no_column: "Check column spelling or qualify with table name / alias (e.g. students.student_id).",
                hint_ambiguous_col: "Prefix the column with its table name or alias in SELECT, ON, or WHERE.",
                hint_fk_fail: "Referenced parent row does not exist, or a child row blocks DELETE/UPDATE.",
                hint_unique_fail: "Duplicate PRIMARY KEY or UNIQUE value detected.",
                hint_notnull_fail: "A NOT NULL column received NULL or an empty value.",
                hint_syntax: "Check commas, quotes, parentheses, and clause order (SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY).",
                hint_data_header: "Each @table block needs a column header line using name:TYPE separated by |.",
                hint_data_fk: "Ensure the referenced parent @table and column are defined earlier and contain matching values.",
                hint_data_type: "Check INTEGER, TEXT, REAL, NUMERIC, or BLOB formatting (BLOB requires even-length hex bytes)."
        },
        "zh-Hant": {
                page_title: "SQL 模擬器",
                workspace_aria: "工作區分頁",
                tab_code: "程式碼",
                tab_db: "預覽",
                tab_data: "匯入資料",
                tab_docs: "說明文件",
                tab_ai: "AI",
                lang_toggle: "Switch to English",
                run_sql: "執行",
                refresh_db: "重新整理",
                copy_markdown: "複製為 Markdown",
                copied_markdown: "已複製 Markdown",
                copy_failed: "複製失敗",
                copy_prompt: "複製提示詞",
                copied_prompt: "已複製提示詞",
                load_data: "載入",
                reset_data: "全部重設",
                sql_placeholder: "-- 在此輸入 SQLite 查詢",
                data_placeholder: DEFAULT_DATA_PLACEHOLDER,
                waiting_for_load: "等待載入",
                ready_col: "狀態",
                ready_val: "就緒",
                ok_zero_sets: "完成（0 個結果集）",
                error_col: "錯誤",
                no_tables_preview: "資料庫中沒有資料表",
                db_meta_summary: function (table_count, row_count)
                {
                        return table_count + " 個資料表、" + row_count + " 列資料";
                },
                row_count_label: function (row_count)
                {
                        return row_count + " 列";
                },
                ai_intro: "如果你想用 AI 出題並檢查指令輸出，請把這段提示詞貼給 AI。",
                ai_prompt: [
                        "我正在用自訂 SQL 模擬器練習 HKDSE ICT 的 SQLite，請幫我出題並檢查輸出。",
                        "",
                        "1. 自訂資料格式（匯入資料分頁）：",
                        "- # 開頭是註解。",
                        "- 每個資料表用 @table <名稱> 開頭。",
                        "- 下一行用 | 分隔欄位，格式為 名稱:TYPE，可加修飾詞。",
                        "- 支援型別：INTEGER、TEXT、REAL、NUMERIC、BLOB。",
                        "- 支援修飾詞：PK、UNIQUE、FK(資料表.欄位)。",
                        "- 下方每一列用 | 分隔數值，空白或 NULL 代表空值；BLOB 請填偶數位數十六進位。",
                        "",
                        "2. SQL 輸出格式（程式碼分頁）：",
                        "- 執行真實 SQLite 查詢（支援 WITH、JOIN、GROUP BY、HAVING、CASE、聚合函數與視窗函數）。",
                        "- 輸出表格會顯示欄位名稱，空值顯示為 NULL。",
                        "- 複製為 Markdown 會輸出對齊的管線表格（含標題列、分隔列與補白儲存格）。",
                        "",
                        "任務：給我一組雙資料表自訂資料與一題 SQLite 題目；我作答後，請幫我檢查貼上的 Markdown 輸出。"
                ].join("\n"),
                loaded_summary: function (table_count, row_count)
                {
                        return "已載入 " + table_count + " 個資料表、" + row_count + " 列資料";
                },
                reset_summary: "已重設為預設資料集與預設 SQL 查詢",
                syntax_error_prefix: "語法錯誤：\n",
                err_lbl_hint: "提示",
                hint_no_table: "請到「預覽」或「匯入資料」確認 @table 名稱，並檢查是否已按「載入」。",
                hint_no_column: "請檢查欄位拼字，或加上資料表／別名限定（例如 students.student_id）。",
                hint_ambiguous_col: "在 SELECT、ON 或 WHERE 中，請為同名欄位加上資料表或別名前綴。",
                hint_fk_fail: "參照的父資料列不存在，或子資料表仍有紀錄阻擋 DELETE／UPDATE。",
                hint_unique_fail: "PRIMARY KEY 或 UNIQUE 欄位出現重複值。",
                hint_notnull_fail: "NOT NULL 欄位收到 NULL 或空白值。",
                hint_syntax: "請檢查逗號、引號、括號與子句順序（SELECT、FROM、WHERE、GROUP BY、HAVING、ORDER BY）。",
                hint_data_header: "每個 @table 區塊都需要以 | 分隔的欄位定義列（格式：名稱:TYPE）。",
                hint_data_fk: "請確認參照的父資料表與欄位已於上方定義，且存在對應鍵值。",
                hint_data_type: "請檢查 INTEGER、TEXT、REAL、NUMERIC 或 BLOB 格式（BLOB 需為偶數位數十六進位）。"
        }
};




/* Active UI language, active tab, and latest rendered result state */
let current_lang = "en";
let active_tab_name = "code";
let last_output_mode = "ready";
let last_summary_counts = null;
let last_error_message = "";
let last_sql_columns = ["status"];
let last_sql_rows = [["ready"]];
let copy_reset_timer = null;
let prompt_copy_reset_timer = null;
let initial_output_panel_max_height = null;
let sql_editor_needs_sync = false;




/* Extract the offending identifier/token from an error message when present */
function extract_error_token(raw_msg)
{
        const msg = String(raw_msg || "");
        const patterns = [
                /no such column:\s*([A-Za-z0-9_."`]+)/i,
                /no such table:\s*([A-Za-z0-9_."`]+)/i,
                /ambiguous column name:\s*([A-Za-z0-9_."`]+)/i,
                /near\s+["'`]([^"'`]+)["'`]/i,
                /constraint failed:\s*([A-Za-z0-9_."`]+)/i
        ];

        for (let i = 0; i < patterns.length; i++)
        {
                const match = msg.match(patterns[i]);
                if (match && match[1])
                {
                        return match[1];
                }
        }

        return "";
}




/* Render an error message with its offending token highlighted in red */
function highlight_error_message_html(raw_msg)
{
        const msg = String(raw_msg || "");
        const token = extract_error_token(msg);

        if (!token)
        {
                return escape_html(msg);
        }

        const idx = msg.lastIndexOf(token);
        if (idx === -1)
        {
                return escape_html(msg);
        }

        const before = msg.slice(0, idx);
        const after = msg.slice(idx + token.length);

        return escape_html(before) + '<span class="err_bad_token">' + escape_html(token) + "</span>" + escape_html(after);
}




/* Build a Rust-style SQLite error diagnostic (no line/code fields) */
function format_verbose_sql_error(raw_sql, err)
{
        const dict = t();
        const raw_msg = err && err.message ? String(err.message) : String(err);
        const lower = raw_msg.toLowerCase();
        const compact_query = String(raw_sql || "").trim().replace(/\s+/g, " ");
        const hints = [];

        if (lower.indexOf("no such table") !== -1)
        {
                hints.push(dict.hint_no_table);
        }
        else if (lower.indexOf("no such column") !== -1)
        {
                hints.push(dict.hint_no_column);
        }
        else if (lower.indexOf("ambiguous column name") !== -1)
        {
                hints.push(dict.hint_ambiguous_col);
        }
        else if (lower.indexOf("foreign key constraint failed") !== -1)
        {
                hints.push(dict.hint_fk_fail);
        }
        else if (lower.indexOf("unique constraint failed") !== -1 || lower.indexOf("primary key") !== -1)
        {
                hints.push(dict.hint_unique_fail);
        }
        else if (lower.indexOf("not null constraint failed") !== -1)
        {
                hints.push(dict.hint_notnull_fail);
        }
        else if (lower.indexOf("near \"") !== -1 || lower.indexOf("syntax error") !== -1 || lower.indexOf("incomplete input") !== -1)
        {
                hints.push(dict.hint_syntax);
        }

        return {
                message: raw_msg,
                snippet: compact_query ? compact_query.slice(0, 180) : "",
                hint: hints.join(" ")
        };
}




/* Build a Rust-style import-data error diagnostic (no line/code fields) */
function format_verbose_data_error(raw_data, err)
{
        const dict = t();
        const raw_msg = err && err.message ? String(err.message) : String(err);
        const lower = raw_msg.toLowerCase();
        let hint = "";

        if (lower.indexOf("foreign key") !== -1 || lower.indexOf("fk") !== -1)
        {
                hint = dict.hint_data_fk;
        }
        else if (lower.indexOf("blob") !== -1 || lower.indexOf("type") !== -1 || lower.indexOf("integer") !== -1 || lower.indexOf("real") !== -1)
        {
                hint = dict.hint_data_type;
        }
        else if (lower.indexOf("column") !== -1 || lower.indexOf("header") !== -1 || lower.indexOf("@table") !== -1)
        {
                hint = dict.hint_data_header;
        }

        return {
                message: raw_msg,
                snippet: err && err.table ? "@table " + String(err.table) : "",
                hint: hint
        };
}




/* Render a Rust-style error object with red error token, highlighted offending token, and faded italic hint */
function render_rust_error_html(err_obj)
{
        const dict = t();
        const label = dict.error_col || "error";
        const sep = current_lang === "zh-Hant" ? "：" : ": ";
        const parts = [
                '<span class="err_title"><span class="err_token">' + escape_html(label) + '</span>' + escape_html(sep) + highlight_error_message_html(err_obj.message) + "</span>"
        ];

        if (err_obj.snippet)
        {
                parts.push('<span class="err_pipe">  |</span>');
                parts.push('<span class="err_pipe">  | </span><span class="err_body">' + escape_html(err_obj.snippet) + "</span>");
        }

        if (err_obj.hint)
        {
                parts.push('<span class="err_pipe">  |</span>');
                parts.push('<span class="err_hint">  = ' + escape_html(dict.err_lbl_hint) + ": " + escape_html(err_obj.hint) + "</span>");
        }

        return parts.join("\n");
}




/* Lock SQL output max-height to its initial loaded height so it scrolls instead of growing */
function capture_initial_output_max_height()
{
        const panel = document.getElementById(SQL_OUTPUT_PANEL_ID);

        if (!panel || panel.offsetParent === null)
        {
                return;
        }

        const measured = Math.round(panel.getBoundingClientRect().height);
        if (measured > 0)
        {
                initial_output_panel_max_height = measured;
                panel.style.maxHeight = measured + "px";
        }
}




/* Cap preview table scroll containers to 5 rows when exceeding 5 records */
function apply_preview_row_caps(container)
{
        const boxes = container.querySelectorAll(".db_table_box");

        for (let i = 0; i < boxes.length; i++)
        {
                const box = boxes[i];
                const scroll_el = box.querySelector(".db_table_scroll");
                const rows = box.querySelectorAll("tbody tr");

                if (!scroll_el)
                {
                        continue;
                }

                scroll_el.style.maxHeight = "";

                if (rows.length <= PREVIEW_MAX_ROWS)
                {
                        continue;
                }

                const thead = box.querySelector("thead");
                const thead_height = thead ? thead.getBoundingClientRect().height : 52;
                let five_rows_height = 0;

                for (let r = 0; r < PREVIEW_MAX_ROWS; r++)
                {
                        five_rows_height += rows[r].getBoundingClientRect().height;
                }

                const vertical_padding = 24;
                scroll_el.style.maxHeight = Math.ceil(thead_height + five_rows_height + vertical_padding) + "px";
        }
}




/* Return dictionary entry for the current language */
function t()
{
        return I18N[current_lang] || I18N.en;
}




/* Classify a SQLite runtime value + declared column type for coloring */
function classify_cell_type(val, decl_type)
{
        if (val === null || val === undefined)
        {
                return { cls: "val_null", text: "NULL" };
        }

        if (val instanceof Uint8Array || ArrayBuffer.isView(val))
        {
                const bytes = Array.from(val);
                const hex = bytes.map(function (b)
                {
                        return b.toString(16).padStart(2, "0").toUpperCase();
                }).join("");
                return { cls: "val_blob", text: "0x" + hex };
        }

        const upper_type = String(decl_type || "").toUpperCase();

        if (upper_type.indexOf("BLOB") !== -1)
        {
                return { cls: "val_blob", text: String(val) };
        }

        if (typeof val === "number")
        {
                if (upper_type.indexOf("REAL") !== -1 || upper_type.indexOf("NUMERIC") !== -1 || !Number.isInteger(val))
                {
                        return { cls: "val_real", text: String(val) };
                }

                return { cls: "val_integer", text: String(val) };
        }

        return { cls: "val_text", text: String(val) };
}




/* Render live table boxes for the preview tab */
async function refresh_database_preview()
{
        const container = document.getElementById(DB_TABLES_CONTAINER_ID);
        const meta_el = document.getElementById(DB_META_ID);
        const dict = t();

        if (!container)
        {
                return;
        }

        try
        {
                const snapshots = await snapshot_database_tables();
                let total_rows = 0;

                for (let i = 0; i < snapshots.length; i++)
                {
                        total_rows += snapshots[i].rows.length;
                }

                if (meta_el)
                {
                        meta_el.textContent = dict.db_meta_summary(snapshots.length, total_rows);
                }

                if (snapshots.length === 0)
                {
                        container.innerHTML = '<div class="output_panel"><table class="output_grid"><tbody><tr><td class="val_null">' + escape_html(dict.no_tables_preview) + "</td></tr></tbody></table></div>";
                        return;
                }

                const cards = snapshots.map(function (tbl)
                {
                        const th_html = tbl.columns.map(function (col)
                        {
                                const dtype = tbl.col_types[col] ? " (" + escape_html(tbl.col_types[col]) + ")" : "";
                                return "<th>" + escape_html(col) + dtype + "</th>";
                        }).join("");

                        const rows_html = tbl.rows.map(function (row)
                        {
                                const tds = tbl.columns.map(function (col, idx)
                                {
                                        const info = classify_cell_type(row[idx], tbl.col_types[col]);
                                        return '<td class="' + info.cls + '">' + escape_html(info.text) + "</td>";
                                }).join("");

                                return "<tr>" + tds + "</tr>";
                        }).join("");

                        return [
                                '<article class="db_table_box">',
                                '        <div class="db_table_titlebar">',
                                '                <span>' + escape_html(tbl.name) + "</span>",
                                '                <span class="db_table_count">' + escape_html(dict.row_count_label(tbl.rows.length)) + "</span>",
                                "        </div>",
                                '        <div class="db_table_scroll">',
                                '                <table class="output_grid">',
                                "                        <thead><tr>" + th_html + "</tr></thead>",
                                "                        <tbody>" + rows_html + "</tbody>",
                                "                </table>",
                                "        </div>",
                                "</article>"
                        ].join("\n");
                });

                container.innerHTML = cards.join("\n");
                apply_preview_row_caps(container);
        }
        catch (err)
        {
                const err_obj = format_verbose_sql_error("", err);
                container.innerHTML = '<div class="output_panel"><table class="output_grid"><tbody><tr><td class="status_error">' + render_rust_error_html(err_obj) + "</td></tr></tbody></table></div>";
        }
}




/* Keep dimmed default dataset visible only when textarea is empty */
function sync_data_editor()
{
        const data_input = document.getElementById(DATA_INPUT_ID);
        const default_layer = document.getElementById(DATA_DEFAULT_LAYER_ID);

        if (!data_input || !default_layer)
        {
                return;
        }

        if (typeof DEFAULT_CUSTOM_DATA === "string")
        {
                default_layer.textContent = DEFAULT_CUSTOM_DATA;
        }

        default_layer.scrollTop = data_input.scrollTop;
        default_layer.scrollLeft = data_input.scrollLeft;
        default_layer.style.visibility = data_input.value.trim() === "" ? "visible" : "hidden";
}




/* Read saved SQL query draft from localStorage if available */
function read_saved_sql_query()
{
        try
        {
                return localStorage.getItem(STORAGE_SQL_KEY);
        }
        catch (_)
        {
                return null;
        }
}




/* Persist or clear SQL query draft in localStorage */
function write_saved_sql_query(value)
{
        try
        {
                if (value.trim() === "")
                {
                        localStorage.removeItem(STORAGE_SQL_KEY);
                }
                else
                {
                        localStorage.setItem(STORAGE_SQL_KEY, value);
                }
        }
        catch (_)
        {
                /* Ignore storage quota/privacy errors */
        }
}




/* Read saved custom dataset draft from localStorage if available */
function read_saved_custom_data()
{
        try
        {
                return localStorage.getItem(STORAGE_DATA_KEY) || "";
        }
        catch (_)
        {
                return "";
        }
}




/* Persist or clear custom dataset draft in localStorage */
function write_saved_custom_data(value)
{
        try
        {
                if (value.trim() === "")
                {
                        localStorage.removeItem(STORAGE_DATA_KEY);
                }
                else
                {
                        localStorage.setItem(STORAGE_DATA_KEY, value);
                }
        }
        catch (_)
        {
                /* Ignore storage quota/privacy errors */
        }
}




/* Apply active language to static controls, placeholders, and dynamic boxes */
function apply_language_ui()
{
        const dict = t();

        document.documentElement.lang = current_lang;
        document.title = dict.page_title;

        const tab_bar = document.querySelector(".tab_bar");
        const tab_code = document.getElementById(TAB_CODE_ID);
        const tab_db = document.getElementById(TAB_DB_ID);
        const tab_data = document.getElementById(TAB_DATA_ID);
        const tab_docs = document.getElementById(TAB_DOCS_ID);
        const tab_ai = document.getElementById(TAB_AI_ID);
        const btn_lang = document.getElementById(LANG_TOGGLE_BTN_ID);
        const btn_run = document.getElementById(SQL_RUN_BTN_ID);
        const btn_refresh = document.getElementById(DB_REFRESH_BTN_ID);
        const btn_copy = document.getElementById(SQL_COPY_MD_BTN_ID);
        const btn_load = document.getElementById(DATA_LOAD_BTN_ID);
        const btn_reset = document.getElementById(DATA_RESET_BTN_ID);
        const sql_input = document.getElementById(SQL_INPUT_ID);
        const data_input = document.getElementById(DATA_INPUT_ID);
        const data_output = document.getElementById(DATA_OUTPUT_BOX_ID);
        const ai_intro = document.getElementById(AI_INTRO_ID);
        const ai_prompt_box = document.getElementById(AI_PROMPT_BOX_ID);
        const btn_copy_prompt = document.getElementById(AI_COPY_BTN_ID);


        if (tab_bar)
        {
                tab_bar.setAttribute("aria-label", dict.workspace_aria);
        }

        if (tab_code)
        {
                tab_code.textContent = dict.tab_code;
        }

        if (tab_db)
        {
                tab_db.textContent = dict.tab_db;
        }

        if (tab_data)
        {
                tab_data.textContent = dict.tab_data;
        }

        if (tab_docs)
        {
                tab_docs.textContent = dict.tab_docs;
        }

        if (tab_ai)
        {
                tab_ai.textContent = dict.tab_ai;
        }

        if (typeof render_documentation_tab === "function")
        {
                render_documentation_tab(current_lang);
        }

        if (btn_lang)
        {
                btn_lang.textContent = dict.lang_toggle;
        }

        if (btn_run)
        {
                btn_run.textContent = dict.run_sql;
        }

        if (btn_refresh)
        {
                btn_refresh.textContent = dict.refresh_db;
        }

        if (btn_copy && !copy_reset_timer)
        {
                btn_copy.textContent = dict.copy_markdown;
        }

        if (btn_load)
        {
                btn_load.textContent = dict.load_data;
        }

        if (btn_reset)
        {
                btn_reset.textContent = dict.reset_data;
        }

        if (sql_input)
        {
                sql_input.placeholder = dict.sql_placeholder;
        }

        if (data_input)
        {
                data_input.placeholder = dict.data_placeholder;
        }

        if (ai_intro)
        {
                ai_intro.textContent = dict.ai_intro;
        }

        if (ai_prompt_box)
        {
                ai_prompt_box.value = dict.ai_prompt;
        }

        if (btn_copy_prompt && !prompt_copy_reset_timer)
        {
                btn_copy_prompt.textContent = dict.copy_prompt;
        }

        if (data_output)
        {
                if (last_output_mode === "waiting")
                {
                        data_output.textContent = dict.waiting_for_load;
                }
                else if (last_output_mode === "loaded" && last_summary_counts)
                {
                        data_output.textContent = dict.loaded_summary(
                                last_summary_counts.table_count,
                                last_summary_counts.row_count
                        );
                }
                else if (last_output_mode === "reset" && last_summary_counts)
                {
                        data_output.textContent = dict.reset_summary + " (" + dict.loaded_summary(
                                last_summary_counts.table_count,
                                last_summary_counts.row_count
                        ) + ")";
                }
                else if (last_output_mode === "data_error")
                {
                        if (last_error_message && typeof last_error_message === "object")
                        {
                                data_output.innerHTML = render_rust_error_html(last_error_message);
                        }
                        else
                        {
                                data_output.textContent = dict.syntax_error_prefix + last_error_message;
                        }
                }
        }

        if (last_output_mode === "ready")
        {
                render_sql_output([dict.ready_col], [[dict.ready_val]], false, "ready");
        }
        else if (last_output_mode === "zero_sets")
        {
                render_sql_output([dict.ready_col], [[dict.ok_zero_sets]], false, "zero_sets");
        }
        else if (last_output_mode === "sql_error")
        {
                render_sql_output([dict.error_col], [[last_error_message]], true, "sql_error");
        }

        if (active_tab_name === "preview")
        {
                refresh_database_preview();
        }
}




/* Toggle between English and Traditional Chinese */
function toggle_language()
{
        current_lang = current_lang === "en" ? "zh-Hant" : "en";
        apply_language_ui();
}




/* Switch active tab button and visible workspace panel */
function switch_tab(target_name)
{
        const ACTIVE_TAB_CLASS = "tab_active";
        const ACTIVE_PANEL_CLASS = "panel_active";

        const tab_code = document.getElementById(TAB_CODE_ID);
        const tab_db = document.getElementById(TAB_DB_ID);
        const tab_data = document.getElementById(TAB_DATA_ID);
        const tab_docs = document.getElementById(TAB_DOCS_ID);
        const tab_ai = document.getElementById(TAB_AI_ID);
        const panel_code = document.getElementById(PANEL_CODE_ID);
        const panel_db = document.getElementById(PANEL_DB_ID);
        const panel_data = document.getElementById(PANEL_DATA_ID);
        const panel_docs = document.getElementById(PANEL_DOCS_ID);
        const panel_ai = document.getElementById(PANEL_AI_ID);


        if (!tab_code || !tab_db || !tab_data || !tab_docs || !tab_ai || !panel_code || !panel_db || !panel_data || !panel_docs || !panel_ai)
        {
                return;
        }


        active_tab_name = target_name;

        tab_code.classList.toggle(ACTIVE_TAB_CLASS, target_name === "code");
        tab_db.classList.toggle(ACTIVE_TAB_CLASS, target_name === "preview");
        tab_data.classList.toggle(ACTIVE_TAB_CLASS, target_name === "data");
        tab_docs.classList.toggle(ACTIVE_TAB_CLASS, target_name === "docs");
        tab_ai.classList.toggle(ACTIVE_TAB_CLASS, target_name === "ai");

        panel_code.classList.toggle(ACTIVE_PANEL_CLASS, target_name === "code");
        panel_db.classList.toggle(ACTIVE_PANEL_CLASS, target_name === "preview");
        panel_data.classList.toggle(ACTIVE_PANEL_CLASS, target_name === "data");
        panel_docs.classList.toggle(ACTIVE_PANEL_CLASS, target_name === "docs");
        panel_ai.classList.toggle(ACTIVE_PANEL_CLASS, target_name === "ai");

        if (target_name === "code")
        {
                const sql_input = document.getElementById(SQL_INPUT_ID);
                if (sql_input)
                {
                        sql_input.disabled = false;
                        sql_input.readOnly = false;
                        sync_sql_editor();
                        sync_gutter_scroll();
                }

                if (initial_output_panel_max_height === null)
                {
                        capture_initial_output_max_height();
                }
        }
        else if (target_name === "preview")
        {
                refresh_database_preview();
        }
}




/* Escape raw text so HTML tags cannot break overlays or tables */
function escape_html(raw_text)
{
        return raw_text
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");
}




/* Apply simple SQLite syntax highlighting using VS Code token classes */
function highlight_sql(raw_sql)
{
        const SQL_TOKEN_REGEX = /(--[^\n]*)|('(?:''|[^'])*')|(\b(?:WITH|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|ADD|JOIN|INNER|LEFT|RIGHT|CROSS|ON|AS|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|ORDER|BY|ASC|DESC|GROUP|HAVING|LIMIT|OFFSET|DISTINCT|UNION|ALL|CASE|WHEN|THEN|ELSE|END|PRIMARY|KEY|FOREIGN|REFERENCES|INTEGER|TEXT|REAL|BLOB|DEFAULT|UNIQUE|CHECK|EXISTS|AUTOINCREMENT|PRAGMA)\b)|(\b(?:COUNT|SUM|AVG|MIN|MAX|ROUND|LOWER|UPPER|LENGTH|SUBSTR|COALESCE|IFNULL|TYPEOF|ABS)\b)(?=\s*\()|(\b\d+(?:\.\d+)?\b)/gi;

        const escaped_sql = escape_html(raw_sql);


        return escaped_sql.replace(SQL_TOKEN_REGEX, function (match, comment, str, keyword, func, num)
        {
                if (comment)
                {
                        return '<span class="tok_comment">' + comment + '</span>';
                }

                if (str)
                {
                        return '<span class="tok_string">' + str + '</span>';
                }

                if (keyword)
                {
                        return '<span class="tok_keyword">' + keyword + '</span>';
                }

                if (func)
                {
                        return '<span class="tok_function">' + func + '</span>';
                }

                if (num)
                {
                        return '<span class="tok_number">' + num + '</span>';
                }

                return match;
        });
}




/* Uppercase SQLite keywords/functions outside comments and string literals */
function auto_capitalize_sql_keywords(sql_input)
{
        const raw_sql = sql_input.value;
        const caret_start = sql_input.selectionStart;
        const caret_end = sql_input.selectionEnd;

        const updated_sql = raw_sql.replace(/(--[^\n]*)|('(?:''|[^'])*')|([A-Za-z_][A-Za-z0-9_]*)/g, function (match, comment, str, word, offset)
        {
                if (comment || str)
                {
                        return match;
                }

                const next_char = raw_sql.charAt(offset + word.length);
                if (next_char === ".")
                {
                        return match;
                }

                if (SQL_KEYWORD_UPPER_REGEX.test(word))
                {
                        SQL_KEYWORD_UPPER_REGEX.lastIndex = 0;
                        return word.toUpperCase();
                }
                SQL_KEYWORD_UPPER_REGEX.lastIndex = 0;

                if (next_char === "(" || /\s/.test(next_char))
                {
                        const candidate = match + (next_char === "(" ? "(" : "");
                        if (SQL_FUNCTION_UPPER_REGEX.test(candidate))
                        {
                                SQL_FUNCTION_UPPER_REGEX.lastIndex = 0;
                                return word.toUpperCase();
                        }
                        SQL_FUNCTION_UPPER_REGEX.lastIndex = 0;
                }

                return match;
        });

        if (updated_sql === raw_sql)
        {
                return;
        }

        const delta = updated_sql.length - raw_sql.length;
        sql_input.value = updated_sql;

        if (typeof caret_start === "number" && typeof caret_end === "number")
        {
                const next_start = Math.max(0, Math.min(updated_sql.length, caret_start + delta));
                const next_end = Math.max(0, Math.min(updated_sql.length, caret_end + delta));
                sql_input.setSelectionRange(next_start, next_end);
        }
}




/* Insert 4-space indent or unindent selected lines by up to 4 spaces */
function handle_sql_tab_indent(sql_input, shift_key)
{
        const val = sql_input.value;
        const start = sql_input.selectionStart;
        const end = sql_input.selectionEnd;

        if (!shift_key && start === end)
        {
                sql_input.value = val.slice(0, start) + SQL_INDENT_UNIT + val.slice(end);
                const next_pos = start + SQL_INDENT_UNIT.length;
                sql_input.setSelectionRange(next_pos, next_pos);
                return;
        }

        const line_start = val.lastIndexOf("\n", start - 1) + 1;
        const line_end_idx = val.indexOf("\n", end);
        const block_end = line_end_idx === -1 ? val.length : line_end_idx;
        const block = val.slice(line_start, block_end);
        const lines = block.split("\n");

        let first_delta = 0;
        let total_delta = 0;

        const updated_lines = lines.map(function (line, idx)
        {
                if (!shift_key)
                {
                        if (idx === 0)
                        {
                                first_delta = SQL_INDENT_UNIT.length;
                        }
                        total_delta += SQL_INDENT_UNIT.length;
                        return SQL_INDENT_UNIT + line;
                }

                let removed = 0;
                if (line.startsWith(SQL_INDENT_UNIT))
                {
                        removed = SQL_INDENT_UNIT.length;
                }
                else
                {
                        const match = line.match(/^ {1,3}/);
                        removed = match ? match[0].length : 0;
                }

                if (idx === 0)
                {
                        first_delta = -removed;
                }
                total_delta -= removed;
                return line.slice(removed);
        });

        sql_input.value = val.slice(0, line_start) + updated_lines.join("\n") + val.slice(block_end);

        const next_start = Math.max(line_start, start + first_delta);
        const next_end = Math.max(next_start, end + total_delta);
        sql_input.setSelectionRange(next_start, next_end);
}




/* Preserve line indentation on Enter and expand empty bracket pairs */
function handle_sql_newline_indent(sql_input)
{
        const val = sql_input.value;
        const start = sql_input.selectionStart;
        const end = sql_input.selectionEnd;

        const line_start = val.lastIndexOf("\n", start - 1) + 1;
        const line_before = val.slice(line_start, start);
        const indent_match = line_before.match(/^[ \t]*/);
        const base_indent = indent_match ? indent_match[0] : "";

        const prev_char = start > 0 ? val.charAt(start - 1) : "";
        const next_char = val.charAt(end);
        const opens_block = prev_char === "(" || prev_char === "[" || prev_char === "{";
        const closes_pair = (prev_char === "(" && next_char === ")") ||
                (prev_char === "[" && next_char === "]") ||
                (prev_char === "{" && next_char === "}");

        if (opens_block && closes_pair)
        {
                const inner_indent = base_indent + SQL_INDENT_UNIT;
                const insertion = "\n" + inner_indent + "\n" + base_indent;
                sql_input.value = val.slice(0, start) + insertion + val.slice(end);
                const caret_pos = start + 1 + inner_indent.length;
                sql_input.setSelectionRange(caret_pos, caret_pos);
                return;
        }

        const next_indent = opens_block ? base_indent + SQL_INDENT_UNIT : base_indent;
        const insertion = "\n" + next_indent;
        sql_input.value = val.slice(0, start) + insertion + val.slice(end);
        const caret_pos = start + insertion.length;
        sql_input.setSelectionRange(caret_pos, caret_pos);
}




/* Autoclose brackets/quotes, skip over matching closers, or smart-backspace indents/pairs */
function handle_sql_autoclose_keydown(sql_input, event)
{
        if (event.ctrlKey || event.metaKey || event.altKey)
        {
                return false;
        }

        const val = sql_input.value;
        const start = sql_input.selectionStart;
        const end = sql_input.selectionEnd;

        if (event.key === "Enter")
        {
                event.preventDefault();
                handle_sql_newline_indent(sql_input);
                return true;
        }

        if (event.key === "Backspace" && start === end && start > 0)
        {
                const prev = val.charAt(start - 1);
                const next = val.charAt(start);
                if (SQL_AUTO_CLOSE_PAIRS[prev] === next)
                {
                        event.preventDefault();
                        sql_input.value = val.slice(0, start - 1) + val.slice(start + 1);
                        sql_input.setSelectionRange(start - 1, start - 1);
                        return true;
                }

                const line_start = val.lastIndexOf("\n", start - 1) + 1;
                const before_caret = val.slice(line_start, start);
                if (before_caret.length > 0 && /^[ \t]+$/.test(before_caret))
                {
                        let remove_len = 1;
                        if (before_caret.endsWith("\t"))
                        {
                                remove_len = 1;
                        }
                        else
                        {
                                const trailing_spaces = before_caret.match(/ +$/);
                                if (trailing_spaces)
                                {
                                        const count = trailing_spaces[0].length;
                                        const rem = count % SQL_INDENT_UNIT.length;
                                        remove_len = rem === 0 ? SQL_INDENT_UNIT.length : rem;
                                }
                        }

                        event.preventDefault();
                        const next_pos = start - remove_len;
                        sql_input.value = val.slice(0, next_pos) + val.slice(start);
                        sql_input.setSelectionRange(next_pos, next_pos);
                        return true;
                }

                return false;
        }

        if (event.key.length !== 1)
        {
                return false;
        }

        const key = event.key;
        const closing_chars = Object.values(SQL_AUTO_CLOSE_PAIRS);

        /* Skip over an existing matching closing delimiter when typing it */
        if (start === end && closing_chars.indexOf(key) !== -1 && val.charAt(start) === key)
        {
                const prev = val.charAt(start - 1);
                const is_quote_pair = (key === "'" || key === '"' || key === "`") && SQL_AUTO_CLOSE_PAIRS[prev] === key;
                if (key === ")" || key === "]" || key === "}" || is_quote_pair)
                {
                        event.preventDefault();
                        sql_input.setSelectionRange(start + 1, start + 1);
                        return true;
                }
        }

        const closer = SQL_AUTO_CLOSE_PAIRS[key];
        if (!closer)
        {
                return false;
        }

        /* Avoid doubling quotes right after an identifier character */
        if ((key === "'" || key === '"' || key === "`") && start > 0 && /[A-Za-z0-9_]$/.test(val.charAt(start - 1)))
        {
                return false;
        }

        event.preventDefault();
        const selected = val.slice(start, end);
        sql_input.value = val.slice(0, start) + key + selected + closer + val.slice(end);

        if (start === end)
        {
                sql_input.setSelectionRange(start + 1, start + 1);
        }
        else
        {
                sql_input.setSelectionRange(start + 1, end + 1);
        }

        return true;
}




/* Refresh line number gutter, highlight overlay, and textarea scroll size */
function sync_sql_editor()
{
        const sql_input = document.getElementById(SQL_INPUT_ID);
        const sql_highlight_code = document.getElementById(SQL_HIGHLIGHT_CODE_ID);
        const sql_highlight_layer = document.getElementById(SQL_HIGHLIGHT_LAYER_ID);
        const sql_line_numbers = document.getElementById(SQL_LINE_NUMBERS_ID);


        if (!sql_input || !sql_highlight_code || !sql_highlight_layer || !sql_line_numbers)
        {
                return;
        }


        const raw_sql = sql_input.value;
        const display_sql = raw_sql.endsWith("\n") ? raw_sql + " " : raw_sql;
        sql_highlight_code.innerHTML = highlight_sql(display_sql);


        const line_count = raw_sql.split("\n").length;
        const lines = [];

        for (let i = 1; i <= line_count; i++)
        {
                lines.push(String(i));
        }

        sql_line_numbers.textContent = lines.join("\n");

        /* Do not measure/lock inline height or width while the code panel is hidden */
        if (active_tab_name !== "code" || sql_input.offsetParent === null)
        {
                sql_editor_needs_sync = true;
                sql_input.style.height = "";
                sql_input.style.width = "";
                return;
        }

        sql_editor_needs_sync = false;
        sql_input.style.height = "auto";
        sql_input.style.width = "100%";

        const content_height = Math.max(sql_highlight_layer.scrollHeight, sql_input.scrollHeight);
        const content_width = Math.max(sql_highlight_layer.scrollWidth, sql_input.scrollWidth);

        sql_input.style.height = content_height + "px";
        sql_input.style.width = content_width + "px";
}




/* Keep gutter vertical scroll aligned with the editor viewport */
function sync_gutter_scroll()
{
        const sql_input = document.getElementById(SQL_INPUT_ID);
        const sql_line_numbers = document.getElementById(SQL_LINE_NUMBERS_ID);


        if (!sql_input || !sql_line_numbers || !sql_input.parentElement)
        {
                return;
        }

        sql_line_numbers.scrollTop = sql_input.parentElement.scrollTop;
}




/* Format the latest SQL result set as an aligned Markdown table */
function format_result_as_markdown(columns, rows)
{
        const col_count = columns.length;
        const widths = [];


        for (let c = 0; c < col_count; c++)
        {
                const header = String(columns[c]);
                let max_len = header.length;

                for (let r = 0; r < rows.length; r++)
                {
                        const val = rows[r][c];
                        const cell_text = (val === null || val === undefined ? "NULL" : String(val)).replace(/\|/g, "\\|");

                        if (cell_text.length > max_len)
                        {
                                max_len = cell_text.length;
                        }
                }

                widths.push(Math.max(max_len, 3));
        }


        const header_line = "| " + columns.map(function (col, c)
        {
                return String(col).replace(/\|/g, "\\|").padEnd(widths[c], " ");
        }).join(" | ") + " |";

        const separator_line = "| " + widths.map(function (w)
        {
                return "-".repeat(w);
        }).join(" | ") + " |";

        const row_lines = rows.map(function (row)
        {
                return "| " + row.map(function (val, c)
                {
                        const text = (val === null || val === undefined ? "NULL" : String(val)).replace(/\|/g, "\\|");
                        return text.padEnd(widths[c], " ");
                }).join(" | ") + " |";
        });


        return [header_line, separator_line].concat(row_lines).join("\n");
}




/* Copy text to clipboard with fallback for non-HTTPS local hosts */
async function copy_text_to_clipboard(text)
{
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function")
        {
                await navigator.clipboard.writeText(text);
                return;
        }

        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();

        try
        {
                document.execCommand("copy");
        }
        finally
        {
                document.body.removeChild(helper);
        }
}




/* Handle copy prompt button click on the AI tab */
async function handle_copy_prompt()
{
        const btn_copy = document.getElementById(AI_COPY_BTN_ID);
        const prompt_box = document.getElementById(AI_PROMPT_BOX_ID);
        const dict = t();

        if (!btn_copy || !prompt_box)
        {
                return;
        }


        try
        {
                await copy_text_to_clipboard(prompt_box.value);
                btn_copy.textContent = dict.copied_prompt;
        }
        catch (err)
        {
                btn_copy.textContent = dict.copy_failed;
        }


        if (prompt_copy_reset_timer)
        {
                clearTimeout(prompt_copy_reset_timer);
        }

        prompt_copy_reset_timer = setTimeout(function ()
        {
                btn_copy.textContent = t().copy_prompt;
                prompt_copy_reset_timer = null;
        }, 1600);
}




/* Handle copy as markdown button click */
async function handle_copy_markdown()
{
        const btn_copy = document.getElementById(SQL_COPY_MD_BTN_ID);
        const dict = t();

        if (!btn_copy)
        {
                return;
        }


        const markdown_text = format_result_as_markdown(last_sql_columns, last_sql_rows);

        try
        {
                await copy_text_to_clipboard(markdown_text);
                btn_copy.textContent = dict.copied_markdown;
        }
        catch (err)
        {
                btn_copy.textContent = dict.copy_failed;
        }


        if (copy_reset_timer)
        {
                clearTimeout(copy_reset_timer);
        }

        copy_reset_timer = setTimeout(function ()
        {
                btn_copy.textContent = t().copy_markdown;
                copy_reset_timer = null;
        }, 1600);
}




/* Render SQL query results or error messages in the output grid */
function render_sql_output(columns, rows, is_error, mode_override)
{
        const table = document.getElementById(SQL_OUTPUT_TABLE_ID);
        const panel = document.getElementById(SQL_OUTPUT_PANEL_ID);

        if (!table)
        {
                return;
        }


        if (mode_override)
        {
                last_output_mode = mode_override;
        }
        else
        {
                last_output_mode = is_error ? "sql_error" : "rows";
        }

        last_sql_columns = columns.slice();
        last_sql_rows = rows.map(function (row)
        {
                return row.slice();
        });


        const thead_cells = columns.map(function (col)
        {
                return "<th>" + escape_html(String(col)) + "</th>";
        }).join("");

        const tbody_rows = rows.map(function (row)
        {
                const cells = row.map(function (val)
                {
                        if (is_error)
                        {
                                if (val && typeof val === "object" && typeof val.message === "string")
                                {
                                        return '<td class="status_error">' + render_rust_error_html(val) + "</td>";
                                }

                                const text = val === null || val === undefined ? "NULL" : String(val);
                                return '<td class="status_error">' + escape_html(text) + "</td>";
                        }

                        if (mode_override === "ready" || mode_override === "zero_sets")
                        {
                                const text = val === null || val === undefined ? "NULL" : String(val);
                                return "<td>" + escape_html(text) + "</td>";
                        }

                        const info = classify_cell_type(val, "");
                        return '<td class="' + info.cls + '">' + escape_html(info.text) + "</td>";
                }).join("");

                return "<tr>" + cells + "</tr>";
        }).join("");


        table.innerHTML =
                "<thead><tr>" + thead_cells + "</tr></thead>" +
                "<tbody>" + tbody_rows + "</tbody>";

        if (panel && initial_output_panel_max_height)
        {
                panel.style.maxHeight = initial_output_panel_max_height + "px";
                panel.scrollTop = 0;
        }
}




/* Execute current SQL query and update the grid */
async function handle_run_sql()
{
        const sql_input = document.getElementById(SQL_INPUT_ID);
        const dict = t();

        if (!sql_input)
        {
                return;
        }


        try
        {
                const results = await run_sql_query(sql_input.value);

                if (!results || results.length === 0)
                {
                        last_output_mode = "zero_sets";
                        render_sql_output([dict.ready_col], [[dict.ok_zero_sets]], false, "zero_sets");
                        return;
                }

                const last_set = results[results.length - 1];
                last_output_mode = "rows";
                render_sql_output(last_set.columns, last_set.values, false, "rows");
        }
        catch (err)
        {
                const err_obj = format_verbose_sql_error(sql_input.value, err);
                last_output_mode = "sql_error";
                last_error_message = err_obj;
                render_sql_output([dict.error_col], [[err_obj]], true, "sql_error");
        }
}




/* Load custom data text into SQLite and display syntax/load result */
async function handle_load_data()
{
        const data_input = document.getElementById(DATA_INPUT_ID);
        const data_output = document.getElementById(DATA_OUTPUT_BOX_ID);
        const dict = t();

        if (!data_input || !data_output)
        {
                return;
        }


        data_output.classList.remove("status_ok", "status_error");

        try
        {
                const raw = data_input.value.trim();
                const summary = raw
                        ? await parse_and_load_custom_data(data_input.value)
                        : await seed_default_data();

                last_output_mode = "loaded";
                last_summary_counts = {
                        table_count: summary.table_count,
                        row_count: summary.row_count
                };
                data_output.classList.add("status_ok");
                data_output.textContent = dict.loaded_summary(summary.table_count, summary.row_count);

                if (active_tab_name === "preview")
                {
                        refresh_database_preview();
                }
        }
        catch (err)
        {
                const err_obj = format_verbose_data_error(data_input.value, err);
                last_output_mode = "data_error";
                last_error_message = err_obj;
                data_output.classList.add("status_error");
                data_output.innerHTML = render_rust_error_html(err_obj);
        }
}




/* Reset custom data input, saved draft, SQL input, and SQLite DB back to defaults */
async function handle_reset_data()
{
        const data_input = document.getElementById(DATA_INPUT_ID);
        const sql_input = document.getElementById(SQL_INPUT_ID);
        const data_output = document.getElementById(DATA_OUTPUT_BOX_ID);
        const dict = t();

        if (!data_input || !data_output)
        {
                return;
        }

        write_saved_custom_data("");
        data_input.value = "";
        data_input.disabled = false;
        data_input.readOnly = false;
        sync_data_editor();

        if (sql_input)
        {
                sql_input.disabled = false;
                sql_input.readOnly = false;
                sql_input.value = DEFAULT_SQL_QUERY;
                write_saved_sql_query(DEFAULT_SQL_QUERY);
                auto_capitalize_sql_keywords(sql_input);
                sync_sql_editor();
        }

        data_output.classList.remove("status_ok", "status_error");

        try
        {
                const summary = await seed_default_data();
                last_output_mode = "reset";
                last_summary_counts = {
                        table_count: summary.table_count,
                        row_count: summary.row_count
                };
                data_output.classList.add("status_ok");
                data_output.textContent = dict.reset_summary + " (" + dict.loaded_summary(summary.table_count, summary.row_count) + ")";

                if (active_tab_name === "preview")
                {
                        refresh_database_preview();
                }
        }
        catch (err)
        {
                const err_obj = format_verbose_data_error(data_input.value, err);
                last_output_mode = "data_error";
                last_error_message = err_obj;
                data_output.classList.add("status_error");
                data_output.innerHTML = render_rust_error_html(err_obj);
        }
}




/* Attach tab, language, preview, docs, ai, editor, and action listeners */
async function init_page_logic()
{
        const tab_code = document.getElementById(TAB_CODE_ID);
        const tab_db = document.getElementById(TAB_DB_ID);
        const tab_data = document.getElementById(TAB_DATA_ID);
        const tab_docs = document.getElementById(TAB_DOCS_ID);
        const tab_ai = document.getElementById(TAB_AI_ID);
        const btn_lang = document.getElementById(LANG_TOGGLE_BTN_ID);
        const sql_input = document.getElementById(SQL_INPUT_ID);
        const btn_run = document.getElementById(SQL_RUN_BTN_ID);
        const btn_refresh = document.getElementById(DB_REFRESH_BTN_ID);
        const btn_copy_md = document.getElementById(SQL_COPY_MD_BTN_ID);
        const data_input = document.getElementById(DATA_INPUT_ID);
        const btn_load = document.getElementById(DATA_LOAD_BTN_ID);
        const btn_reset = document.getElementById(DATA_RESET_BTN_ID);
        const btn_copy_prompt = document.getElementById(AI_COPY_BTN_ID);


        if (tab_code)
        {
                tab_code.addEventListener("click", function ()
                {
                        switch_tab("code");
                });
        }

        if (tab_db)
        {
                tab_db.addEventListener("click", function ()
                {
                        switch_tab("preview");
                });
        }

        if (tab_data)
        {
                tab_data.addEventListener("click", function ()
                {
                        switch_tab("data");
                });
        }

        if (tab_docs)
        {
                tab_docs.addEventListener("click", function ()
                {
                        switch_tab("docs");
                });
        }

        if (tab_ai)
        {
                tab_ai.addEventListener("click", function ()
                {
                        switch_tab("ai");
                });
        }

        if (btn_lang)
        {
                btn_lang.addEventListener("click", toggle_language);
        }

        if (btn_run)
        {
                btn_run.addEventListener("click", handle_run_sql);
        }

        if (btn_refresh)
        {
                btn_refresh.addEventListener("click", refresh_database_preview);
        }

        if (btn_copy_md)
        {
                btn_copy_md.addEventListener("click", handle_copy_markdown);
        }

        if (data_input)
        {
                const saved_data = read_saved_custom_data();
                if (saved_data)
                {
                        data_input.value = saved_data;
                }

                data_input.addEventListener("input", function ()
                {
                        write_saved_custom_data(data_input.value);
                        sync_data_editor();
                });

                data_input.addEventListener("scroll", sync_data_editor);
                sync_data_editor();
        }

        if (btn_load)
        {
                btn_load.addEventListener("click", handle_load_data);
        }

        if (btn_reset)
        {
                btn_reset.addEventListener("click", handle_reset_data);
        }

        if (btn_copy_prompt)
        {
                btn_copy_prompt.addEventListener("click", handle_copy_prompt);
        }

        if (typeof init_documentation_tab === "function")
        {
                init_documentation_tab();
        }

        if (sql_input)
        {
                const saved_sql = read_saved_sql_query();
                sql_input.value = saved_sql !== null ? saved_sql : DEFAULT_SQL_QUERY;

                sql_input.addEventListener("input", function ()
                {
                        auto_capitalize_sql_keywords(sql_input);
                        write_saved_sql_query(sql_input.value);
                        sync_sql_editor();
                });

                sql_input.addEventListener("keydown", function (event)
                {
                        if ((event.ctrlKey || event.metaKey) && event.key === "Enter")
                        {
                                event.preventDefault();
                                handle_run_sql();
                                return;
                        }

                        if (event.key === "Tab")
                        {
                                event.preventDefault();
                                handle_sql_tab_indent(sql_input, event.shiftKey);
                                auto_capitalize_sql_keywords(sql_input);
                                write_saved_sql_query(sql_input.value);
                                sync_sql_editor();
                                return;
                        }

                        if (handle_sql_autoclose_keydown(sql_input, event))
                        {
                                auto_capitalize_sql_keywords(sql_input);
                                write_saved_sql_query(sql_input.value);
                                sync_sql_editor();
                        }
                });

                if (sql_input.parentElement)
                {
                        sql_input.parentElement.addEventListener("scroll", sync_gutter_scroll);
                }

                auto_capitalize_sql_keywords(sql_input);
                sync_sql_editor();
        }


        apply_language_ui();
        capture_initial_output_max_height();

        /* Seed initial dataset (or persisted custom draft) before any user query runs */
        await handle_load_data();
}




/* Initialize UI listeners once the DOM is ready */
document.addEventListener("DOMContentLoaded", function ()
{
        init_page_logic();
});
