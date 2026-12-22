/* Standalone documentation content and renderer for the docs tab */
const DOC_PANEL_ID = "panel_docs";
const DOC_TAB_ID = "tab_docs";
const DOC_SELECTOR_ID = "doc_section_select";
const DOC_CONTENT_ID = "doc_section_content";




/* Bilingual documentation sections with fake UI previews */
const DOC_SECTIONS = {
        en: {
                tab_label: "documentation",
                selector_label: "section",
                options: [
                        { value: "code_tab", label: "how to use code tab" },
                        { value: "data_tab", label: "how to use data tab" },
                        { value: "custom_format", label: "custom data format" }
                ],
                sections: {
                        code_tab: {
                                title: "how to use the code tab",
                                steps: [
                                        "type your sql command in the dark box on the left.",
                                        "click run (or press ctrl + enter / cmd + enter).",
                                        "read the table below. click copy as markdown to copy it."
                                ],
                                note: "you can use with, group by, as, max, avg, and joins.",
                                preview_kind: "code",
                                preview_button: "run",
                                preview_box: "SELECT student_id, AVG(score) AS avg_score\nFROM exam_records\nGROUP BY student_id;",
                                preview_copy: "copy as markdown"
                        },
                        data_tab: {
                                title: "how to use the data tab",
                                steps: [
                                        "paste your tables into the big yellow box.",
                                        "click load to parse the text and build the database.",
                                        "check the dark status box at the bottom for errors."
                                ],
                                note: "if the box is empty, loading brings back the default 2-table data.",
                                preview_kind: "data",
                                preview_button: "load",
                                preview_box: "loaded 2 table(s), 8 row(s)",
                                preview_copy: ""
                        },
                        custom_format: {
                                title: "custom data format",
                                steps: [
                                        "start each table with @table <name>.",
                                        "next line: column definitions joined by | using col:TYPE and optional modifiers.",
                                        "supported types: INTEGER, TEXT, REAL, NUMERIC, BLOB.",
                                        "supported modifiers: PK, UNIQUE, FK(table.column).",
                                        "put rows below using | between values. use NULL or leave blank for null."
                                ],
                                note: "lines starting with # are comments. BLOB values use even hex bytes.",
                                preview_kind: "format",
                                preview_button: "load",
                                preview_box: "@table students\nid:INTEGER:PK | name:TEXT | tag:BLOB\n101 | Chan, Tai Man | 89504E47",
                                preview_copy: ""
                        }
                }
        },
        "zh-Hant": {
                tab_label: "說明文件",
                selector_label: "章節",
                options: [
                        { value: "code_tab", label: "如何使用程式碼分頁" },
                        { value: "data_tab", label: "如何使用資料分頁" },
                        { value: "custom_format", label: "自訂資料格式說明" }
                ],
                sections: {
                        code_tab: {
                                title: "如何使用程式碼分頁",
                                steps: [
                                        "在左側深色輸入框寫入 SQL 指令。",
                                        "按「執行」（或按 Ctrl + Enter / Cmd + Enter）。",
                                        "查看下方結果表格，需要時按「複製為 Markdown」。"
                                ],
                                note: "支援 WITH、GROUP BY、AS、MAX、AVG 與 JOIN。",
                                preview_kind: "code",
                                preview_button: "執行",
                                preview_box: "SELECT student_id, AVG(score) AS avg_score\nFROM exam_records\nGROUP BY student_id;",
                                preview_copy: "複製為 Markdown"
                        },
                        data_tab: {
                                title: "如何使用資料分頁",
                                steps: [
                                        "把資料表貼進上方黃色大輸入框。",
                                        "按「載入」解析文字並建立資料庫。",
                                        "看最下方深色狀態框，確認有沒有錯誤。"
                                ],
                                note: "如果輸入框是空的，按載入會放回預設的 2 個資料表。",
                                preview_kind: "data",
                                preview_button: "載入",
                                preview_box: "已載入 2 個資料表、8 列資料",
                                preview_copy: ""
                        },
                        custom_format: {
                                title: "自訂資料格式說明",
                                steps: [
                                        "每個資料表用 @table <名稱> 開頭。",
                                        "下一行用 | 分隔欄位定義，格式為 欄位:TYPE，可加修飾詞。",
                                        "支援的型別：INTEGER、TEXT、REAL、NUMERIC、BLOB。",
                                        "支援的修飾詞：PK、UNIQUE、FK(資料表.欄位)。",
                                        "下方每一列用 | 分隔數值，空白或 NULL 代表空值。"
                                ],
                                note: "# 開頭是註解；BLOB 請填偶數位數的十六進位位元組。",
                                preview_kind: "format",
                                preview_button: "載入",
                                preview_box: "@table students\nid:INTEGER:PK | name:TEXT | tag:BLOB\n101 | Chan, Tai Man | 89504E47",
                                preview_copy: ""
                        }
                }
        }
};




/* Active documentation section key */
let active_doc_section = "code_tab";




/* Escape plain text for safe HTML rendering inside docs */
function doc_escape_html(raw_text)
{
        return String(raw_text)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");
}




/* Build fake UI preview markup for a documentation section */
function build_doc_preview(sec)
{
        if (sec.preview_kind === "code")
        {
                return [
                        '<div class="doc_preview_shell">',
                        '        <div class="doc_fake_row">',
                        '                <div class="doc_fake_box doc_fake_sql">' + doc_escape_html(sec.preview_box) + "</div>",
                        '                <span class="doc_fake_btn" aria-hidden="true">' + doc_escape_html(sec.preview_button) + "</span>",
                        "        </div>",
                        '        <div class="doc_fake_grid_wrap">',
                        '                <table class="output_grid doc_fake_grid">',
                        "                        <thead><tr><th>student_id</th><th>avg_score</th></tr></thead>",
                        "                        <tbody><tr><td>101</td><td>89.75</td></tr></tbody>",
                        "                </table>",
                        "        </div>",
                        '        <span class="doc_fake_btn doc_fake_full" aria-hidden="true">' + doc_escape_html(sec.preview_copy) + "</span>",
                        "</div>"
                ].join("\n");
        }

        if (sec.preview_kind === "data")
        {
                return [
                        '<div class="doc_preview_shell">',
                        '        <div class="doc_fake_box doc_fake_paper">@table students\nid:INTEGER:PK | name:TEXT\n101 | Chan, Tai Man</div>',
                        '        <span class="doc_fake_btn doc_fake_load" aria-hidden="true">' + doc_escape_html(sec.preview_button) + "</span>",
                        '        <div class="doc_fake_box doc_fake_sql status_ok">' + doc_escape_html(sec.preview_box) + "</div>",
                        "</div>"
                ].join("\n");
        }

        return [
                '<div class="doc_preview_shell">',
                '        <div class="doc_fake_box doc_fake_paper">' + doc_escape_html(sec.preview_box) + "</div>",
                "</div>"
        ].join("\n");
}




/* Render the documentation tab controls and selected section */
function render_documentation_tab(lang_code)
{
        const bundle = DOC_SECTIONS[lang_code] || DOC_SECTIONS.en;
        const tab_btn = document.getElementById(DOC_TAB_ID);
        const label_el = document.getElementById("doc_selector_label");
        const select_el = document.getElementById(DOC_SELECTOR_ID);
        const content_el = document.getElementById(DOC_CONTENT_ID);


        if (tab_btn)
        {
                tab_btn.textContent = bundle.tab_label;
        }

        if (label_el)
        {
                label_el.textContent = bundle.selector_label;
        }

        if (select_el)
        {
                select_el.innerHTML = bundle.options.map(function (opt)
                {
                        const selected = opt.value === active_doc_section ? " selected" : "";
                        return '<option value="' + opt.value + '"' + selected + ">" + doc_escape_html(opt.label) + "</option>";
                }).join("");
        }

        if (!content_el)
        {
                return;
        }


        const sec = bundle.sections[active_doc_section] || bundle.sections.code_tab;
        const steps_html = sec.steps.map(function (step)
        {
                return "<li>" + doc_escape_html(step) + "</li>";
        }).join("");


        content_el.innerHTML = [
                '<h2 class="doc_heading">' + doc_escape_html(sec.title) + "</h2>",
                '<ol class="doc_steps">' + steps_html + "</ol>",
                '<p class="doc_note">' + doc_escape_html(sec.note) + "</p>",
                build_doc_preview(sec)
        ].join("\n");
}




/* Bind selector change event once */
function init_documentation_tab()
{
        const select_el = document.getElementById(DOC_SELECTOR_ID);

        if (!select_el || select_el.dataset.docBound === "1")
        {
                return;
        }

        select_el.dataset.docBound = "1";
        select_el.addEventListener("change", function (event)
        {
                active_doc_section = event.target.value;
                const lang = document.documentElement.lang === "zh-Hant" ? "zh-Hant" : "en";
                render_documentation_tab(lang);
        });
}
