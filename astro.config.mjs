// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import starlight from '@astrojs/starlight';
import starlightThemeRapide from 'starlight-theme-rapide'
import mermaid from 'astro-mermaid';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkBaseLinks from './remark-base-links.mjs';

const base='/docs/';

// https://astro.build/config
export default defineConfig({
    site: 'https://oriorioin.cn/docs',
    base,
    integrations: [
        icon(),
        mermaid({
            autoTheme: true
        }),
        starlight({
            plugins: [starlightThemeRapide()],
            // frontmatter 链接（如 splash 首页 hero 按钮）不走 Markdown 管线，
            // 由路由数据中间件补 base 前缀（见 src/starlightRouteData.ts）。
            routeMiddleware: './src/starlightRouteData.ts',
            logo: {
                // 与前端应用（packages/ui/src/components/AppLayout.vue）保持一致：
                // 浅色用品牌蓝 orilogo.svg，深色用 orilogogrey.svg
                light: './src/assets/orilogo.svg',
                dark: './src/assets/orilogogrey.svg',
                // 图标已是完整品牌标识（含 ORI 字样），不再重复显示站点标题
                replacesTitle: true,
            },
            title: 'ORION Automation',
            head: [
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css',
          },
        },
      ],
            lastUpdated: true,
            defaultLocale: 'root',
            locales: {
                root: { label: '中文', lang: 'zh-CN' },
                'en': { label: 'English', lang: 'en' },
                ja: { label: '日本語', lang: 'ja' },
            },
            components: {
                Footer: './src/components/customFooter.astro',
                // 原生 <select> 的展开面板无法用 CSS 定制（深色下是一块白底），
                // 换成自绘下拉；规范对齐前端应用 packages/ui 的 CustomSelect。
                LanguageSelect: './src/components/LanguageSelect.astro',
                // header 右侧：把原来的社交图标组替换成「Try ORION」主按钮
                // （按语言分域名，见该组件头注释）
                SocialIcons: './src/components/SocialIcons.astro',
                // 内置实现是原生 <select>：图标固定 laptop 且只有 14px（与语言切换器
                // 的 16px 地球不一致）、面板由系统自绘。换成自绘三档下拉，
                // 文案对齐前端应用的 跟随系统 / 浅色 / 深色。
                ThemeSelect: './src/components/ThemeSelect.astro',
            },
            customCss: ['./src/styles/custom.css'],
            // header 右侧不再放外链图标：原先的 ORION 火箭图标（指向 oriorion.com）
            // 已下线，入口统一收敛为「Try ORION」按钮，由
            // src/components/SocialIcons.astro 按当前语言渲染对应域名。
            social: [],
            sidebar: [
                {
                    label: '快速开始',
                    translations: {
                        root: '快速开始',
                        ja: 'クイックスタート',
                        en: 'Quick Start'
                    },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'guides', collapsed: true } }],
                },
                {
                    label: '操作指南',
                    translations: {
                        root: '操作指南',
                        en: 'How-to',
                        ja: '操作ガイド'
                    },
                    collapsed: true,
                    items: [
                        {
                            // 产品四大模块：Build / Run / Optimize / Admin。
                            // 模块标识是 build（目录名也用它），中文界面上叫
                            // 「设计」，日文叫「設計」，英文才写 Build。
                            label: '设计',
                            translations: {
                                root: '设计',
                                en: 'Build',
                                ja: '設計'
                            },
                            collapsed: true,
                            // 分组镜像产品左侧栏的 tab（build.nav.*）；新文档要手动加到对应 tab 组里。
                            items: [
                                {
                                    label: '工作空间',
                                    translations: {
                                        root: '工作空间',
                                        en: 'Workspace',
                                        ja: 'ワークスペース'
                                    },
                                    collapsed: true,
                                    items: [
                                        'howto/build/workspace',
                                        'howto/build/workspace-detail',
                                        'howto/build/workspace-apps',
                                        'howto/build/workspace-resources',
                                        'howto/build/workspace-runs',
                                        'howto/build/workspace-readme',
                                        'howto/build/app',
                                        'howto/build/editor',
                                        'howto/build/publish'
                                    ]
                                },
                                {
                                    label: '能力中心',
                                    translations: {
                                        root: '能力中心',
                                        en: 'Capability Center',
                                        ja: 'ケイパビリティセンター'
                                    },
                                    collapsed: true,
                                    items: [
                                        'howto/build/components',
                                        'howto/build/connector',
                                        'howto/build/worker',
                                        'howto/build/skill',
                                        'howto/build/agent',
                                        'howto/build/model',
                                        'howto/build/idp'
                                    ]
                                },
                                {
                                    label: '我的引擎',
                                    translations: {
                                        root: '我的引擎',
                                        en: 'My Engines',
                                        ja: 'マイエンジン'
                                    },
                                    collapsed: true,
                                    items: ['howto/build/engines']
                                },
                                {
                                    label: 'DaVinci',
                                    translations: {
                                        root: 'DaVinci',
                                        en: 'DaVinci',
                                        ja: 'DaVinci'
                                    },
                                    collapsed: true,
                                    items: ['howto/build/davinci']
                                },
                                {
                                    label: '实验室',
                                    translations: {
                                        root: '实验室',
                                        en: 'Lab',
                                        ja: 'ラボ'
                                    },
                                    collapsed: true,
                                    items: ['howto/build/lab']
                                }
                            ]
                        },
                        {
                            // 流程运行模块：模块标识 run（目录名也用它），
                            // 界面上叫「运行」（顶部导航抽屉入口 module.run）。
                            // 分组镜像产品左侧栏的 tab；新文档要手动加到对应 tab 组里。
                            label: '运行',
                            translations: {
                                root: '运行',
                                en: 'Run',
                                ja: '実行'
                            },
                            collapsed: true,
                            items: [
                                {
                                    label: '看板',
                                    translations: {
                                        root: '看板',
                                        en: 'Dashboard',
                                        ja: 'ダッシュボード'
                                    },
                                    collapsed: true,
                                    items: [
                                        'howto/run/dashboard',
                                        'howto/run/dashboard/cards',
                                        'howto/run/dashboard/trends',
                                        'howto/run/dashboard/incidents'
                                    ]
                                },
                                {
                                    label: '流程定义',
                                    translations: {
                                        root: '流程定义',
                                        en: 'Process Definitions',
                                        ja: 'プロセス定義'
                                    },
                                    collapsed: true,
                                    items: [
                                        'howto/run/process',
                                        'howto/run/process/view',
                                        'howto/run/process/runtime',
                                        'howto/run/process/history',
                                        'howto/run/process/start',
                                        'howto/run/process/suspend',
                                        'howto/run/process/migrate',
                                        'howto/run/process/modify',
                                        'howto/run/process/restart',
                                        'howto/run/process/analysis',
                                        'howto/run/process/more'
                                    ]
                                },
                                {
                                    label: '决策',
                                    translations: {
                                        root: '决策',
                                        en: 'Decisions',
                                        ja: 'デシジョン'
                                    },
                                    collapsed: true,
                                    items: ['howto/run/decision', 'howto/run/decision/simulation']
                                },
                                {
                                    label: '部署',
                                    translations: {
                                        root: '部署',
                                        en: 'Deployments',
                                        ja: 'デプロイ'
                                    },
                                    collapsed: true,
                                    items: ['howto/run/deployment']
                                },
                                {
                                    label: 'Job执行器',
                                    translations: {
                                        root: 'Job执行器',
                                        en: 'Job Executor',
                                        ja: 'Job 実行器'
                                    },
                                    collapsed: true,
                                    items: ['howto/run/job']
                                },
                                {
                                    label: '批处理',
                                    translations: {
                                        root: '批处理',
                                        en: 'Batch',
                                        ja: 'バッチ'
                                    },
                                    collapsed: true,
                                    items: [
                                        'howto/run/batch',
                                        'howto/run/batch/track',
                                        'howto/run/batch/delete',
                                        'howto/run/batch/cleanable',
                                        {
                                            // 14 种类型 + 类型总览收进一个可折叠分组，避免把「批处理」组撑成长列。
                                            // 默认收起；落在组内任一页时 Starlight 会自动展开。
                                            label: '批处理类型',
                                            collapsed: true,
                                            items: [
                                                'howto/run/batch/types',
                                                'howto/run/batch/historic-instance-deletion',
                                                'howto/run/batch/process-removal-time',
                                                'howto/run/batch/instance-deletion',
                                                'howto/run/batch/instance-suspension',
                                                'howto/run/batch/set-job-retries',
                                                'howto/run/batch/set-external-task-retries',
                                                'howto/run/batch/set-variables',
                                                'howto/run/batch/correlate-message',
                                                'howto/run/batch/decision-instance-deletion',
                                                'howto/run/batch/decision-removal-time',
                                                'howto/run/batch/batch-removal-time',
                                                'howto/run/batch/instance-modification',
                                                'howto/run/batch/instance-migration',
                                                'howto/run/batch/instance-restart'
                                            ]
                                        }
                                    ]
                                },
                                {
                                    // 分组镜像产品左侧栏的两个独立 tab（run.nav.useroperation / run.nav.cleanup），
                                    // 合并成一个组是当初「一篇覆盖两个 tab」的遗留。
                                    label: '用户操作日志',
                                    translations: {
                                        root: '用户操作日志',
                                        en: 'User Operation Log',
                                        ja: 'ユーザー操作ログ'
                                    },
                                    collapsed: true,
                                    items: ['howto/run/audit']
                                },
                                {
                                    label: '历史清理',
                                    translations: {
                                        root: '历史清理',
                                        en: 'History Cleanup',
                                        ja: '履歴クリーンアップ'
                                    },
                                    collapsed: true,
                                    items: ['howto/run/audit/cleanup']
                                }
                            ]
                        },
                        {
                            // 组织管理模块：模块标识 admin（目录名也用它），
                            // 界面上叫「组织」（顶部导航抽屉入口 module.settings）。
                            // 分组镜像产品左侧栏的 tab；新文档要手动加到对应 tab 组里。
                            label: '组织',
                            translations: {
                                root: '组织',
                                en: 'Organization',
                                ja: '組織'
                            },
                            collapsed: true,
                            items: [
                                {
                                    label: '看板',
                                    translations: {
                                        root: '看板',
                                        en: 'Dashboard',
                                        ja: 'ダッシュボード'
                                    },
                                    collapsed: true,
                                    items: ['howto/admin/dashboard']
                                },
                                {
                                    label: '用户',
                                    translations: {
                                        root: '用户',
                                        en: 'Users',
                                        ja: 'ユーザー'
                                    },
                                    collapsed: true,
                                    items: ['howto/admin/user']
                                },
                                {
                                    label: '组',
                                    translations: {
                                        root: '组',
                                        en: 'Groups',
                                        ja: 'グループ'
                                    },
                                    collapsed: true,
                                    items: ['howto/admin/group']
                                },
                                {
                                    label: '租户',
                                    translations: {
                                        root: '租户',
                                        en: 'Tenants',
                                        ja: 'テナント'
                                    },
                                    collapsed: true,
                                    items: ['howto/admin/tenant']
                                },
                                {
                                    label: '授权',
                                    translations: {
                                        root: '授权',
                                        en: 'Authorization',
                                        ja: '認可'
                                    },
                                    collapsed: true,
                                    items: ['howto/admin/authorization']
                                },
                                {
                                    label: '系统',
                                    translations: {
                                        root: '系统',
                                        en: 'System',
                                        ja: 'システム'
                                    },
                                    collapsed: true,
                                    items: ['howto/admin/system']
                                }
                            ]
                        },
                        {
                            // 任务模块：模块标识 tasks / 目录名 work，
                            // 界面上叫「任务」（顶部导航抽屉入口 module.tasks）。
                            // 分组镜像产品左侧栏的 7 个 tab（workzone.nav.*）；新文档要手动加到对应 tab 组里。
                            label: '任务',
                            translations: {
                                root: '任务',
                                en: 'Work',
                                ja: 'タスク'
                            },
                            collapsed: true,
                            items: [
                                {
                                    label: '工作台',
                                    translations: {
                                        root: '工作台',
                                        en: 'Work Hub',
                                        ja: 'ワークハブ'
                                    },
                                    collapsed: true,
                                    items: ['howto/work/workzone']
                                },
                                {
                                    label: '收件箱',
                                    translations: {
                                        root: '收件箱',
                                        en: 'Inbox',
                                        ja: '受信トレイ'
                                    },
                                    collapsed: true,
                                    items: ['howto/work/inbox', 'howto/work/inbox-detail']
                                },
                                {
                                    label: '流程',
                                    translations: {
                                        root: '流程',
                                        en: 'Processes',
                                        ja: 'プロセス'
                                    },
                                    collapsed: true,
                                    items: ['howto/work/process', 'howto/work/process-instances']
                                },
                                {
                                    label: 'Agents',
                                    translations: {
                                        root: 'Agents',
                                        en: 'Agents',
                                        ja: 'Agents'
                                    },
                                    collapsed: true,
                                    items: ['howto/work/agents']
                                },
                                {
                                    label: '应用',
                                    translations: {
                                        root: '应用',
                                        en: 'Apps',
                                        ja: 'アプリ'
                                    },
                                    collapsed: true,
                                    items: ['howto/work/apps']
                                },
                                {
                                    label: '代理授权',
                                    translations: {
                                        root: '代理授权',
                                        en: 'Delegations',
                                        ja: '代理委任'
                                    },
                                    collapsed: true,
                                    items: ['howto/work/delegation']
                                },
                                {
                                    label: '洞察',
                                    translations: {
                                        root: '洞察',
                                        en: 'Insights',
                                        ja: 'インサイト'
                                    },
                                    collapsed: true,
                                    items: ['howto/work/insights']
                                }
                            ]
                        },
                        {
                            // 移动端应用：目录名 work-mobile（ORION Mobile）。
                            // 分组镜像移动端底部 5 个标签页（mobile.tab.*）；新文档要手动加到对应 tab 组里。
                            label: '移动端',
                            translations: {
                                root: '移动端',
                                en: 'Mobile',
                                ja: 'モバイル'
                            },
                            collapsed: true,
                            items: [
                                {
                                    label: '首页',
                                    translations: {
                                        root: '首页',
                                        en: 'Home',
                                        ja: 'ホーム'
                                    },
                                    collapsed: true,
                                    items: ['howto/work-mobile/home']
                                },
                                {
                                    label: '任务',
                                    translations: {
                                        root: '任务',
                                        en: 'Tasks',
                                        ja: 'タスク'
                                    },
                                    collapsed: true,
                                    items: ['howto/work-mobile/inbox']
                                },
                                {
                                    label: '应用',
                                    translations: {
                                        root: '应用',
                                        en: 'Apps',
                                        ja: 'アプリ'
                                    },
                                    collapsed: true,
                                    items: ['howto/work-mobile/process', 'howto/work-mobile/apps']
                                },
                                {
                                    label: 'Agents',
                                    translations: {
                                        root: 'Agents',
                                        en: 'Agents',
                                        ja: 'Agents'
                                    },
                                    collapsed: true,
                                    items: ['howto/work-mobile/agents']
                                },
                                {
                                    label: '我的',
                                    translations: {
                                        root: '我的',
                                        en: 'Me',
                                        ja: 'マイページ'
                                    },
                                    collapsed: true,
                                    items: ['howto/work-mobile/me']
                                }
                            ]
                        },
                    ],
                },
                {
                    label: '技术参考',
                    translations: {
                        root: '技术参考',
                        en: 'Reference',
                        ja: 'リファレンス'
                    },
                    collapsed: true,
                    items: [
                        {
                            label: 'REST API参考',
                            translations: {
                                root: 'REST API参考',
                                en: 'REST API Reference',
                                ja: 'REST API リファレンス'
                            },
                            slug: 'reference/api',
                            attrs: {
                                target: '_blank',
                                rel: 'noopener noreferrer' // 安全最佳实践，防止新窗口获取原窗口的引用
                            } // 指向 src/content/docs/reference/api.mdx
                        },
                        // 2. 手动定义 bpmn 目录，并为其配置多语言
                       // 2. 手动定义 bpmn 目录，并为其配置多语言与子文件夹扩展
                        {
                            label: 'BPMN',
                            translations: {
                                root: 'BPMN 核心规范',
                                en: 'BPMN',
                                ja: 'BPMN 仕様'
                            },
                            collapsed: true,
                            items: [
                                // 建模器界面参考（原 howto/design/bpmndesign.mdx）。
                                // 固定写在最上方：它是画布各区域与按钮的总说明，
                                // 读者应先知道画布长什么样，再查具体元素。
                                {
                                    label: '建模器界面',
                                    translations: {
                                        root: '建模器界面',
                                        en: 'Modeler UI',
                                        ja: 'モデラー画面'
                                    },
                                    slug: 'reference/bpmn/modeler'
                                },
                                {
                                    label: '事件',
                                    translations: {
                                        root: '事件 (Events)',
                                        en: 'Events',
                                        ja: 'イベント'
                                    },
                                    collapsed: true,
                                    items: [{ autogenerate: { directory: 'reference/bpmn/events', collapsed: true } }]
                                },
                                {
                                    label: '任务',
                                    translations: {
                                        root: '任务 (Tasks)',
                                        en: 'Tasks',
                                        ja: 'タスク'
                                    },
                                    collapsed: true,
                                    items: [{ autogenerate: { directory: 'reference/bpmn/task', collapsed: true } }]
                                },
                                {
                                    label: '子流程',
                                    translations: {
                                        root: '子流程 (Subprocesses)',
                                        en: 'Subprocesses',
                                        ja: 'サブプロセス'
                                    },
                                    collapsed: true,
                                    items: [{ autogenerate: { directory: 'reference/bpmn/subprocess', collapsed: true } }]
                                },
                                {
                                    label: '网关',
                                    translations: {
                                        root: '网关 (Gateways)',
                                        en: 'Gateways',
                                        ja: 'ゲートウェイ'
                                    },
                                    collapsed: true,
                                    items: [{ autogenerate: { directory: 'reference/bpmn/gateway', collapsed: true } }]
                                }
                            ]
                        },
                        // 3. 手动定义 connector 目录
                        {
                            label: '连接器',
                            translations: {
                                root: '连接器',
                                en: 'Connector',
                                ja: 'コネクタ'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/connector', collapsed: true } }]
                        },
                        // 4. 手动定义 spin 目录
                        {
                            label: 'SPIN',
                            translations: {
                                root: '数据处理 (SPIN)',
                                en: 'Data Handling (SPIN)',
                                ja: 'データ処理 (SPIN)'
                            },
                            collapsed: true,
                            items: [
                                // 两种数据格式各成一组：JSON 在前、XML 在后，最后是扩展机制
                                {
                                    label: 'JSON',
                                    translations: { root: 'JSON', en: 'JSON', ja: 'JSON' },
                                    collapsed: true,
                                    items: [{ autogenerate: { directory: 'reference/spin/json', collapsed: true } }]
                                },
                                {
                                    label: 'XML',
                                    translations: { root: 'XML', en: 'XML', ja: 'XML' },
                                    collapsed: true,
                                    items: [{ autogenerate: { directory: 'reference/spin/xml', collapsed: true } }]
                                },
                                {
                                    label: '扩展 SPIN',
                                    translations: {
                                        root: '扩展 SPIN',
                                        en: 'Extending SPIN',
                                        ja: 'SPIN の拡張'
                                    },
                                    slug: 'reference/spin/extending'
                                }
                            ]
                        }
                    ],
                },
                {
                    label: '最佳实践',
                    translations: {
                        root: '最佳实践',
                        ja: 'ベストプラクティス',
                        en: 'Best Practices'
                    },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'bestpractices', collapsed: true } }],
                },
            ],
        }),
    ],
    markdown: {
    // 开启数学公式解析
    // remarkMath + 给正文里的站内绝对链接/图片/JSX 属性补 base 前缀（根目录部署时为空操作）
    remarkPlugins: [remarkMath, [remarkBaseLinks, { base }]],
    rehypePlugins: [rehypeKatex],
  },
});
