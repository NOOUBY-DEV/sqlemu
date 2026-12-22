/* Documentation tab content (en / zh-Hant) with fake UI previews */
const DOC_SECTIONS = {
        en: [
                {
                        id: "overview",
                        title: "Overview & Tabs",
                        steps: [
                                "code: write and execute SQLite queries against the in-memory database, then copy the result grid as an aligned Markdown table.",
                                "preview: live-inspect all non-system tables in separate boxes with rice-cream titlebars, row counts, datatype-colored cells, a refresh button, and automatic refresh whenever you switch to the tab.",
                                "import data: paste custom @table datasets over a dimmed default-dataset preview, load them with syntax/type/FK validation, persist drafts in localStorage, or click reset all to return to the default dataset.",
                                "documentation: browse guides and mock UI previews in English or Traditional Chinese.",
                                "ai: copy a structured prompt for generating practice questions and checking Markdown outputs."
                        ],
                        note: "Use the top-right language toggle to switch labels, statuses, and documentation between English and Traditional Chinese.",
                        preview_mode: "tabs"
                },
                {
                        id: "preview_tab",
                        title: "Live Preview Tab",
                        steps: [
                                "Switch to preview to trigger an automatic snapshot of every table, its declared column types, and its current rows.",
                                "Each table renders in its own box with a #faf5e4 rice-cream titlebar (lighter than --PAGE_BG) showing the table name and row count.",
                                "Cells are colorized by SQLite value and declared type: INTEGER (blue), REAL/NUMERIC (green), TEXT (peach), BLOB hex (gold), and NULL (muted italic).",
                                "Click refresh after running INSERT, UPDATE, DELETE, or DDL statements in code to re-read the database on demand."
                        ],
                        note: "Switching languages while preview is active also refreshes the rendered table metadata and counts.",
                        preview_mode: "preview"
                },
                {
                        id: "import_data",
                        title: "Import Data & Reset All",
                        steps: [
                                "Leave the editor empty to view the dimmed default dataset underneath; typing or pasting replaces it at full contrast and saves a draft to localStorage.",
                                "Start each table with @table <name>, followed by a pipe-separated schema line (name:TYPE with optional PK, UNIQUE, or FK(table.column)).",
                                "Supported types are INTEGER, TEXT, REAL, NUMERIC, and BLOB (even hex bytes, with or without 0x).",
                                "Click load to validate and rebuild the database (an empty editor loads the default dataset), or click reset all to clear the saved draft and restore the default dataset."
                        ],
                        note: "All three validation passes—schema/modifiers, row types and FK targets, and SQLite constraint binding—must pass before tables are replaced.",
                        preview_mode: "data"
                },
                {
                        id: "code_markdown",
                        title: "Code Editor & Markdown Copy",
                        steps: [
                                "Press Ctrl+Enter (or Cmd+Enter) or click run to execute the active SQLite query.",
                                "Multi-statement scripts display the final result set; statements with no rows return a status confirmation.",
                                "Click copy as markdown to copy the latest grid as a padded pipe table for notes or AI checks."
                        ],
                        note: "Pipe characters inside cell values are escaped as \\| and NULL values are preserved as NULL.",
                        preview_mode: "code"
                }
        ],
        "zh-Hant": [
                {
                        id: "overview",
                        title: "總覽與分頁",
                        steps: [
                                "程式碼：針對記憶體中的 SQLite 資料庫撰寫並執行查詢，再將結果表格複製為對齊的 Markdown。",
                                "預覽：以獨立卡片即時檢視所有非系統資料表，配備淺米色標題列、列數、依資料型別上色的儲存格、重新整理按鈕，並在每次切換至此分頁時自動更新。",
                                "匯入資料：在變淡的預設資料集底層貼上自訂 @table 資料、執行語法／型別／外鍵檢查並載入、透過 localStorage 保留草稿，或按全部重設還原預設資料集。",
                                "說明文件：切換中英文查閱操作步驟與介面預覽。",
                                "AI：複製結構化提示詞，方便請 AI 出題並檢查 Markdown 輸出。"
                        ],
                        note: "右上角語言切換鈕會同步更新分頁名稱、狀態訊息與說明文件。",
                        preview_mode: "tabs"
                },
                {
                        id: "preview_tab",
                        title: "即時預覽分頁",
                        steps: [
                                "切換至預覽會自動擷取目前所有資料表、宣告欄位型別與最新資料列。",
                                "每張資料表各有獨立外框與 #faf5e4 標題列（比背景更淺、更柔和），顯示表名與列數。",
                                "儲存格會依型別上色：INTEGER（藍）、REAL／NUMERIC（綠）、TEXT（暖橘）、BLOB 十六進位（金）、NULL（淡灰斜體）。",
                                "在程式碼分頁執行 INSERT、UPDATE、DELETE 或 DDL 後，可按重新整理手動再次讀取。"
                        ],
                        note: "停留在預覽分頁時切換語言，也會同步更新資料表摘要與列數顯示。",
                        preview_mode: "preview"
                },
                {
                        id: "import_data",
                        title: "匯入資料與全部重設",
                        steps: [
                                "編輯區留空時會顯示變淡的預設資料集；輸入或貼上後會以正常對比顯示，並自動存入 localStorage。",
                                "以 @table <名稱> 開頭，下一行用 | 分隔欄位（名稱:TYPE，可加 PK、UNIQUE 或 FK(資料表.欄位)）。",
                                "支援型別為 INTEGER、TEXT、REAL、NUMERIC 與 BLOB（偶數位數十六進位，可加 0x 前綴）。",
                                "按載入會驗證並重建資料庫（留空則載入預設資料集）；按全部重設會清除已存草稿並還原預設資料集。"
                        ],
                        note: "結構與修飾詞、資料列型別與外鍵目標、以及 SQLite 約束綁定三關皆通過後，才會替換資料表。",
                        preview_mode: "data"
                },
                {
                        id: "code_markdown",
                        title: "程式碼編輯器與複製 Markdown",
                        steps: [
                                "按 Ctrl+Enter（或 Cmd+Enter）或點擊執行即可跑 SQLite 查詢。",
                                "多敘述腳本會顯示最後一個結果集；無回傳列的敘述會顯示完成狀態。",
                                "按複製為 Markdown 可將最新表格轉成對齊的管線表格，方便貼到筆記或請 AI 批改。"
                        ],
                        note: "儲存格內的 | 會跳脫為 \\|，空值則維持為 NULL。",
                        preview_mode: "code"
                }
        ]
};

const DOC_UI_LABELS = {
        en: {
                selector: "section",
                steps_heading: "steps",
                preview_heading: "ui preview",
                tabs: ["code", "preview", "import data", "documentation", "ai"],
                sql_sample: "SELECT student_id, score FROM exam_records WHERE score IS NOT NULL;",
                run_btn: "run",
                refresh_btn: "refresh",
                preview_titlebar: "students",
                preview_rows: "3 row(s)",
                data_sample: "@table students\nstudent_id:INTEGER:PK | full_name:TEXT",
                load_btn: "load",
                reset_btn: "reset all",
                status_ok: "loaded 2 table(s), 8 row(s)",
                copy_btn: "copy as markdown"
        },
        "zh-Hant": {
                selector: "章節",
                steps_heading: "操作步驟",
                preview_heading: "介面預覽",
                tabs: ["程式碼", "預覽", "匯入資料", "說明文件", "AI"],
                sql_sample: "SELECT student_id, score FROM exam_records WHERE score IS NOT NULL;",
                run_btn: "執行",
                refresh_btn: "重新整理",
                preview_titlebar: "students",
                preview_rows: "3 列",
                data_sample: "@table students\nstudent_id:INTEGER:PK | full_name:TEXT",
                load_btn: "載入",
                reset_btn: "全部重設",
                status_ok: "已載入 2 個資料表、8 列資料",
                copy_btn: "複製為 Markdown"
        }
};

let active_doc_section_id = "overview";

function get_doc_sections(lang)
{
        return DOC_SECTIONS[lang] || DOC_SECTIONS.en;
}

function build_doc_preview_html(mode, lang)
{
        const ui = DOC_UI_LABELS[lang] || DOC_UI_LABELS.en;

        if (mode === "preview")
        {
                return [
                        '<div class="doc_preview_shell">',
                        '        <div class="db_toolbar"><span class="doc_fake_btn doc_fake_load">' + ui.refresh_btn + "</span></div>",
                        '        <article class="db_table_box">',
                        '                <div class="db_table_titlebar"><span>' + ui.preview_titlebar + '</span><span class="db_table_count">' + ui.preview_rows + "</span></div>",
                        '                <div class="db_table_scroll"><table class="output_grid"><thead><tr><th>student_id (INTEGER)</th><th>score (REAL)</th></tr></thead><tbody><tr><td class="val_integer">101</td><td class="val_real">88.5</td></tr><tr><td class="val_integer">102</td><td class="val_null">NULL</td></tr></tbody></table></div>',
                        "        </article>",
                        "</div>"
                ].join("\n");
        }

        if (mode === "data")
        {
                return [
                        '<div class="doc_preview_shell">',
                        '        <div class="doc_fake_box doc_fake_paper">' + ui.data_sample + "</div>",
                        '        <div class="doc_fake_row"><span class="doc_fake_btn doc_fake_load">' + ui.load_btn + '</span><span class="doc_fake_btn doc_fake_load">' + ui.reset_btn + "</span></div>",
                        '        <div class="doc_fake_box doc_fake_sql status_ok">' + ui.status_ok + "</div>",
                        "</div>"
                ].join("\n");
        }

        if (mode === "code")
        {
                return [
                        '<div class="doc_preview_shell">',
                        '        <div class="doc_fake_row"><div class="doc_fake_box doc_fake_sql">' + ui.sql_sample + '</div><span class="doc_fake_btn">' + ui.run_btn + "</span></div>",
                        '        <div class="doc_fake_grid_wrap"><table class="output_grid"><thead><tr><th>student_id</th><th>score</th></tr></thead><tbody><tr><td>101</td><td>88.5</td></tr></tbody></table></div>',
                        '        <span class="doc_fake_btn doc_fake_full">' + ui.copy_btn + "</span>",
                        "</div>"
                ].join("\n");
        }

        const tab_pills = ui.tabs.map(function (label, idx)
        {
                const cls = idx === 1 ? "tab_button tab_active" : "tab_button";
                return '<span class="' + cls + '">' + label + "</span>";
        }).join("");

        return [
                '<div class="doc_preview_shell">',
                '        <div class="tab_group">' + tab_pills + "</div>",
                "</div>"
        ].join("\n");
}

function render_documentation_tab(lang)
{
        const select_el = document.getElementById("doc_section_select");
        const label_el = document.getElementById("doc_selector_label");
        const content_el = document.getElementById("doc_section_content");
        const sections = get_doc_sections(lang);
        const ui = DOC_UI_LABELS[lang] || DOC_UI_LABELS.en;

        if (!select_el || !content_el)
        {
                return;
        }

        if (label_el)
        {
                label_el.textContent = ui.selector;
        }

        select_el.innerHTML = sections.map(function (sec)
        {
                const selected = sec.id === active_doc_section_id ? " selected" : "";
                return '<option value="' + sec.id + '"' + selected + ">" + sec.title + "</option>";
        }).join("");

        let current_sec = sections[0];
        for (let i = 0; i < sections.length; i++)
        {
                if (sections[i].id === active_doc_section_id)
                {
                        current_sec = sections[i];
                        break;
                }
        }

        const steps_html = current_sec.steps.map(function (step)
        {
                return "<li>" + step + "</li>";
        }).join("");

        content_el.innerHTML = [
                '<h2 class="doc_heading">' + current_sec.title + "</h2>",
                '<ol class="doc_steps">' + steps_html + "</ol>",
                '<p class="doc_note">' + current_sec.note + "</p>",
                '<h3 class="doc_heading">' + ui.preview_heading + "</h3>",
                build_doc_preview_html(current_sec.preview_mode, lang)
        ].join("\n");
}

function init_documentation_tab()
{
        const select_el = document.getElementById("doc_section_select");

        if (!select_el)
        {
                return;
        }

        select_el.addEventListener("change", function ()
        {
                active_doc_section_id = select_el.value;
                render_documentation_tab(typeof current_lang === "string" ? current_lang : "en");
        });
}
