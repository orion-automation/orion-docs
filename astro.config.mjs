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
    // 旧的能力中心入口已拆成 Explanation「关于能力中心」与 How-to「如何管理能力中心的组件」；
    // 旧地址保留跳转，落到新的概念篇。
    // 目标要自带 base：redirects 的 key 会自动落到 dist/howto/...（含 base 目录），
    // 但 value 是原样写进 meta refresh 的，漏了 `/docs` 会跳到域名根部的 404。
    redirects: {
        '/howto/build/components/': '/docs/bestpractices/aboutcapabilitycenter/',
        '/howto/build/connector/': '/docs/bestpractices/aboutconnector/',
        '/howto/build/worker/': '/docs/bestpractices/aboutworker/',
        '/howto/build/skill/': '/docs/bestpractices/aboutskill/',
        '/howto/build/agent/': '/docs/bestpractices/aboutagent/',
        '/howto/build/model/': '/docs/bestpractices/aboutmodel/',
        '/howto/build/idp/': '/docs/bestpractices/aboutidp/',
        '/en/howto/build/connector/': '/docs/en/bestpractices/aboutconnector/',
        '/en/howto/build/worker/': '/docs/en/bestpractices/aboutworker/',
        '/ja/howto/build/connector/': '/docs/ja/bestpractices/aboutconnector/',
        '/howto/build/engines/': '/docs/bestpractices/aboutengines/',
        '/en/howto/build/engines/': '/docs/en/bestpractices/aboutengines/',
        '/ja/howto/build/engines/': '/docs/ja/bestpractices/aboutengines/',
        '/howto/build/lab/': '/docs/bestpractices/aboutlab/',
        '/en/howto/build/lab/': '/docs/en/bestpractices/aboutlab/',
        '/ja/howto/build/lab/': '/docs/ja/bestpractices/aboutlab/',
        // 组织模块旧操作指南拆成了 Explanation、界面参考与目标导向 How-to，旧地址保留跳转。
        '/howto/admin/dashboard/': '/docs/reference/admin/dashboard/',
        '/howto/admin/user/': '/docs/reference/admin/user/',
        '/howto/admin/group/': '/docs/reference/admin/group/',
        '/howto/admin/tenant/': '/docs/reference/admin/tenant/',
        '/howto/admin/authorization/': '/docs/reference/admin/authorization/',
        '/howto/admin/system/': '/docs/reference/admin/system/',
        '/en/howto/admin/dashboard/': '/docs/en/reference/admin/dashboard/',
        '/en/howto/admin/user/': '/docs/en/reference/admin/user/',
        '/en/howto/admin/group/': '/docs/en/reference/admin/group/',
        '/en/howto/admin/tenant/': '/docs/en/reference/admin/tenant/',
        '/en/howto/admin/authorization/': '/docs/en/reference/admin/authorization/',
        '/en/howto/admin/system/': '/docs/en/reference/admin/system/',
        '/ja/howto/admin/dashboard/': '/docs/ja/reference/admin/dashboard/',
        '/ja/howto/admin/user/': '/docs/ja/reference/admin/user/',
        '/ja/howto/admin/group/': '/docs/ja/reference/admin/group/',
        '/ja/howto/admin/tenant/': '/docs/ja/reference/admin/tenant/',
        '/ja/howto/admin/authorization/': '/docs/ja/reference/admin/authorization/',
        '/ja/howto/admin/system/': '/docs/ja/reference/admin/system/',
        // 运行模块旧操作指南拆分后：并入界面参考或新 How-to 的旧地址保留跳转。
        '/howto/run/dashboard/cards/': '/docs/reference/run/dashboard/',
        '/howto/run/dashboard/incidents/': '/docs/howto/run/dashboard/',
        '/howto/run/process/runtime/': '/docs/reference/run/process-runtime/',
        '/howto/run/process/history/': '/docs/reference/run/process-history/',
        '/howto/run/batch/types/': '/docs/reference/run/batch/',
        '/howto/run/batch/historic-instance-deletion/': '/docs/reference/run/batch/',
        '/howto/run/batch/process-removal-time/': '/docs/reference/run/batch/',
        '/howto/run/batch/instance-deletion/': '/docs/reference/run/batch/',
        '/howto/run/batch/instance-suspension/': '/docs/reference/run/batch/',
        '/howto/run/batch/set-job-retries/': '/docs/reference/run/batch/',
        '/howto/run/batch/set-external-task-retries/': '/docs/reference/run/batch/',
        '/howto/run/batch/set-variables/': '/docs/reference/run/batch/',
        '/howto/run/batch/correlate-message/': '/docs/reference/run/batch/',
        '/howto/run/batch/decision-instance-deletion/': '/docs/reference/run/batch/',
        '/howto/run/batch/decision-removal-time/': '/docs/reference/run/batch/',
        '/howto/run/batch/batch-removal-time/': '/docs/reference/run/batch/',
        '/howto/run/batch/instance-modification/': '/docs/reference/run/batch/',
        '/howto/run/batch/instance-migration/': '/docs/reference/run/batch/',
        '/howto/run/batch/instance-restart/': '/docs/reference/run/batch/',
    },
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
                                        {
                                            label: '关于工作空间',
                                            translations: {
                                                root: '关于工作空间',
                                                en: 'About workspaces',
                                                ja: 'ワークスペースについて'
                                            },
                                            slug: 'bestpractices/aboutworkspace'
                                        },
                                        {
                                            label: '通用操作',
                                            translations: {
                                                root: '通用操作',
                                                en: 'Common tasks',
                                                ja: '共通タスク'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '工作空间列表界面参考',
                                                    translations: {
                                                        root: '工作空间列表界面参考',
                                                        en: 'Workspace list reference',
                                                        ja: 'ワークスペース一覧リファレンス'
                                                    },
                                                    slug: 'reference/workspace/workspace-list'
                                                },
                                                {
                                                    label: '工作空间详情界面参考',
                                                    translations: {
                                                        root: '工作空间详情界面参考',
                                                        en: 'Workspace detail reference',
                                                        ja: 'ワークスペース詳細リファレンス'
                                                    },
                                                    slug: 'reference/workspace/workspace-detail'
                                                },
                                                'howto/build/workspace',
                                                'howto/build/workspace-detail',
                                                'howto/build/workspace-apps',
                                                'howto/build/workspace-resources',
                                                'howto/build/workspace-runs',
                                                'howto/build/workspace-readme',
                                                'howto/build/workspace-guide'
                                            ]
                                        },
                                        {
                                            label: '业务应用',
                                            translations: {
                                                root: '业务应用',
                                                en: 'Business apps',
                                                ja: '業務アプリ'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于业务应用',
                                                    translations: {
                                                        root: '关于业务应用',
                                                        en: 'About business apps',
                                                        ja: '業務アプリについて'
                                                    },
                                                    slug: 'bestpractices/aboutbusinessapp'
                                                },
                                                {
                                                    label: '业务应用界面参考',
                                                    translations: {
                                                        root: '业务应用界面参考',
                                                        en: 'Business app reference',
                                                        ja: '業務アプリ画面リファレンス'
                                                    },
                                                    slug: 'reference/workspace/business-app'
                                                },
                                                'howto/build/app',
                                                'howto/build/app-transfer'
                                            ]
                                        },
                                        {
                                            label: '应用资源',
                                            translations: {
                                                root: '应用资源',
                                                en: 'App resources',
                                                ja: 'アプリのリソース'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关键发现与原始素材参考',
                                                    translations: {
                                                        root: '关键发现与原始素材参考',
                                                        en: 'Key findings and source materials reference',
                                                        ja: '主要な発見と原始資料リファレンス'
                                                    },
                                                    slug: 'reference/workspace/discovery-materials'
                                                },
                                                'howto/build/app-materials',
                                                {
                                                    label: '流程编辑器界面参考',
                                                    translations: {
                                                        root: '流程编辑器界面参考',
                                                        en: 'Process editor reference',
                                                        ja: 'プロセスエディター画面リファレンス'
                                                    },
                                                    slug: 'reference/workspace/process-editor'
                                                },
                                                'howto/build/editor',
                                                'howto/build/publish',
                                                {
                                                    label: '决策编辑器界面参考',
                                                    translations: {
                                                        root: '决策编辑器界面参考',
                                                        en: 'Decision editor reference',
                                                        ja: '決定エディター画面リファレンス'
                                                    },
                                                    slug: 'reference/workspace/decision-editor'
                                                },
                                                {
                                                    label: '表单设计器界面参考',
                                                    translations: {
                                                        root: '表单设计器界面参考',
                                                        en: 'Form designer reference',
                                                        ja: 'フォームデザイナー画面リファレンス'
                                                    },
                                                    slug: 'reference/workspace/form-designer'
                                                },
                                                {
                                                    label: '业务对象参考',
                                                    translations: {
                                                        root: '业务对象参考',
                                                        en: 'Business objects reference',
                                                        ja: '業務オブジェクトリファレンス'
                                                    },
                                                    slug: 'reference/workspace/business-object'
                                                },
                                                {
                                                    label: '应用内连接器参考',
                                                    translations: {
                                                        root: '应用内连接器参考',
                                                        en: 'In-app connectors reference',
                                                        ja: 'アプリ内コネクタ リファレンス'
                                                    },
                                                    slug: 'reference/workspace/app-connector'
                                                },
                                                {
                                                    label: 'JS Worker 参考',
                                                    translations: {
                                                        root: 'JS Worker 参考',
                                                        en: 'JS Worker reference',
                                                        ja: 'JS Worker リファレンス'
                                                    },
                                                    slug: 'reference/workspace/js-worker'
                                                }
                                            ]
                                        }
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
                                        {
                                            label: '关于能力中心',
                                            translations: {
                                                root: '关于能力中心',
                                                en: 'About the Capability Center',
                                                ja: 'ケイパビリティセンターについて'
                                            },
                                            slug: 'bestpractices/aboutcapabilitycenter'
                                        },
                                        {
                                            label: '通用操作',
                                            translations: {
                                                root: '通用操作',
                                                en: 'Common tasks',
                                                ja: '共通タスク'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '能力中心列表界面参考',
                                                    translations: {
                                                        root: '能力中心列表界面参考',
                                                        en: 'Capability Center list reference',
                                                        ja: 'ケイパビリティセンター一覧リファレンス'
                                                    },
                                                    slug: 'reference/build/capability-center'
                                                },
                                                'howto/build/component-manage',
                                                'howto/build/component-i18n',
                                                'howto/build/component-transfer'
                                            ]
                                        },
                                        {
                                            label: '连接器',
                                            translations: { root: '连接器', en: 'Connector', ja: 'コネクタ' },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于连接器',
                                                    translations: { root: '关于连接器', en: 'About connectors', ja: 'コネクタについて' },
                                                    slug: 'bestpractices/aboutconnector'
                                                },
                                                {
                                                    label: '连接器界面参考',
                                                    translations: { root: '连接器界面参考', en: 'Connector interface reference', ja: 'コネクタ画面リファレンス' },
                                                    slug: 'reference/build/connector'
                                                },
                                                'howto/build/connector-request',
                                                'howto/build/connector-response',
                                                'howto/build/connector-test',
                                                'howto/build/connector-use'
                                            ]
                                        },
                                        {
                                            label: '外部执行器',
                                            translations: { root: '外部执行器', en: 'External Worker', ja: '外部実行器' },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于外部执行器模板',
                                                    translations: { root: '关于外部执行器模板', en: 'About external worker templates', ja: '外部実行器テンプレートについて' },
                                                    slug: 'bestpractices/aboutworker'
                                                },
                                                {
                                                    label: '外部执行器模板界面参考',
                                                    translations: { root: '外部执行器模板界面参考', en: 'External worker template interface reference', ja: '外部実行器テンプレート画面リファレンス' },
                                                    slug: 'reference/build/worker'
                                                },
                                                'howto/build/worker-template',
                                                'howto/build/worker-use'
                                            ]
                                        },
                                        {
                                            label: '技能',
                                            translations: { root: '技能', en: 'Skill', ja: 'スキル' },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于技能',
                                                    translations: { root: '关于技能', en: 'About skills', ja: 'スキルについて' },
                                                    slug: 'bestpractices/aboutskill'
                                                },
                                                {
                                                    label: '技能配置界面参考',
                                                    translations: { root: '技能配置界面参考', en: 'Skill configuration interface reference', ja: 'スキル設定画面リファレンス' },
                                                    slug: 'reference/build/skill'
                                                },
                                                'howto/build/skill-define',
                                                'howto/build/skill-result-card',
                                                'howto/build/skill-stella',
                                                'howto/build/skill-orchestrate'
                                            ]
                                        },
                                        {
                                            label: '智能体',
                                            translations: { root: '智能体', en: 'Agent', ja: 'エージェント' },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于智能体',
                                                    translations: { root: '关于智能体', en: 'About agents', ja: 'エージェントについて' },
                                                    slug: 'bestpractices/aboutagent'
                                                },
                                                {
                                                    label: '智能体配置界面参考',
                                                    translations: { root: '智能体配置界面参考', en: 'Agent configuration interface reference', ja: 'エージェント設定画面リファレンス' },
                                                    slug: 'reference/build/agent'
                                                },
                                                'howto/build/agent-access',
                                                'howto/build/agent-behavior',
                                                'howto/build/agent-model',
                                                'howto/build/agent-skills',
                                                'howto/build/agent-output',
                                                'howto/build/agent-use'
                                            ]
                                        },
                                        {
                                            label: '模型',
                                            translations: { root: '模型', en: 'Model', ja: 'モデル' },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于模型接入',
                                                    translations: { root: '关于模型接入', en: 'About model access', ja: 'モデル接続について' },
                                                    slug: 'bestpractices/aboutmodel'
                                                },
                                                {
                                                    label: '模型接入界面参考',
                                                    translations: { root: '模型接入界面参考', en: 'Model access interface reference', ja: 'モデル接続画面リファレンス' },
                                                    slug: 'reference/build/model'
                                                },
                                                'howto/build/model-setup'
                                            ]
                                        },
                                        {
                                            label: '智能文档处理',
                                            translations: { root: '智能文档处理', en: 'Document AI', ja: '文書 AI 処理' },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于智能文档处理',
                                                    translations: { root: '关于智能文档处理', en: 'About Document AI', ja: '文書 AI 処理について' },
                                                    slug: 'bestpractices/aboutidp'
                                                },
                                                {
                                                    label: '智能文档处理配置参考',
                                                    translations: { root: '智能文档处理配置参考', en: 'Document AI configuration reference', ja: '文書 AI 処理設定リファレンス' },
                                                    slug: 'reference/build/idp'
                                                },
                                                'howto/build/idp-configure',
                                                'howto/build/idp-use'
                                            ]
                                        }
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
                                    items: [
                                        {
                                            label: '关于我的引擎',
                                            translations: {
                                                root: '关于我的引擎',
                                                en: 'About My Engines',
                                                ja: 'マイエンジンについて'
                                            },
                                            slug: 'bestpractices/aboutengines'
                                        },
                                        {
                                            label: '我的引擎界面参考',
                                            translations: {
                                                root: '我的引擎界面参考',
                                                en: 'My Engines interface reference',
                                                ja: 'マイエンジン画面リファレンス'
                                            },
                                            slug: 'reference/engines/engines'
                                        },
                                        'howto/build/engine-add',
                                        'howto/build/engine-edit',
                                        {
                                            label: '关于我的业务架构',
                                            translations: {
                                                root: '关于我的业务架构',
                                                en: 'About My Business Architecture',
                                                ja: 'マイビジネスアーキテクチャについて'
                                            },
                                            slug: 'bestpractices/aboutbusinessarchitecture'
                                        },
                                        {
                                            label: '我的业务架构参考',
                                            translations: {
                                                root: '我的业务架构参考',
                                                en: 'My Business Architecture reference',
                                                ja: 'マイビジネスアーキテクチャ リファレンス'
                                            },
                                            slug: 'reference/engines/business-architecture'
                                        },
                                        'howto/build/business-architecture-maintain',
                                        'howto/build/business-architecture-custom',
                                        'howto/build/business-architecture-import',
                                        'howto/build/business-architecture-assign'
                                    ]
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
                                    label: 'ORI 体验实验室',
                                    translations: {
                                        root: 'ORI 体验实验室',
                                        en: 'ORI Experience Lab',
                                        ja: 'ORI エクスペリエンスラボ'
                                    },
                                    collapsed: true,
                                    items: [
                                        {
                                            label: '关于 ORI 体验实验室',
                                            translations: {
                                                root: '关于 ORI 体验实验室',
                                                en: 'About ORI Experience Lab',
                                                ja: 'ORI エクスペリエンスラボについて'
                                            },
                                            slug: 'bestpractices/aboutlab'
                                        },
                                        {
                                            label: 'ORI 体验实验室界面参考',
                                            translations: {
                                                root: 'ORI 体验实验室界面参考',
                                                en: 'ORI Experience Lab interface reference',
                                                ja: 'ORI エクスペリエンスラボ画面リファレンス'
                                            },
                                            slug: 'reference/lab/lab'
                                        },
                                        {
                                            label: '客户旅程图',
                                            translations: {
                                                root: '客户旅程图',
                                                en: 'Customer Journey Map',
                                                ja: 'カスタマージャーニーマップ'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于客户旅程图',
                                                    translations: {
                                                        root: '关于客户旅程图',
                                                        en: 'About Customer Journey Maps',
                                                        ja: 'カスタマージャーニーマップについて'
                                                    },
                                                    slug: 'bestpractices/aboutjourneymap'
                                                },
                                                {
                                                    label: '客户旅程图界面参考',
                                                    translations: {
                                                        root: '客户旅程图界面参考',
                                                        en: 'Customer Journey Map interface reference',
                                                        ja: 'カスタマージャーニーマップ画面リファレンス'
                                                    },
                                                    slug: 'reference/lab/journey-map'
                                                },
                                                'howto/build/journey-model',
                                                'howto/build/journey-assets',
                                                'howto/build/journey-versions',
                                                'howto/build/journey-review'
                                            ]
                                        },
                                        {
                                            label: '服务蓝图',
                                            translations: {
                                                root: '服务蓝图',
                                                en: 'Service Blueprint',
                                                ja: 'サービスブループリント'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '关于服务蓝图',
                                                    translations: {
                                                        root: '关于服务蓝图',
                                                        en: 'About Service Blueprints',
                                                        ja: 'サービスブループリントについて'
                                                    },
                                                    slug: 'bestpractices/aboutserviceblueprint'
                                                },
                                                {
                                                    label: '服务蓝图界面参考',
                                                    translations: {
                                                        root: '服务蓝图界面参考',
                                                        en: 'Service Blueprint interface reference',
                                                        ja: 'サービスブループリント画面リファレンス'
                                                    },
                                                    slug: 'reference/lab/service-blueprint'
                                                },
                                                {
                                                    label: '服务蓝图详细设计与关联参考',
                                                    translations: {
                                                        root: '服务蓝图详细设计与关联参考',
                                                        en: 'Service Blueprint detail design and links reference',
                                                        ja: 'サービスブループリント 詳細設計・関連リファレンス'
                                                    },
                                                    slug: 'reference/lab/service-blueprint-detail'
                                                },
                                                'howto/build/blueprint-from-journey',
                                                'howto/build/blueprint-model',
                                                'howto/build/blueprint-outcomes',
                                                'howto/build/blueprint-process',
                                                'howto/build/blueprint-versions',
                                                'howto/build/blueprint-review'
                                            ]
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            // 运行模块：模块标识 run（目录名也用它），界面上叫「运行」。
                            // 入口是 Explanation「关于运行」，其后按子模块分组：先界面参考，再目标导向 How-to。
                            label: '运行',
                            translations: {
                                root: '运行',
                                en: 'Run',
                                ja: '実行'
                            },
                            collapsed: true,
                            items: [
                                {
                                    label: '关于运行',
                                    translations: {
                                        root: '关于运行',
                                        en: 'About the Run module',
                                        ja: '実行について'
                                    },
                                    slug: 'bestpractices/aboutrun'
                                },
                                {
                                    label: '看板',
                                    translations: {
                                        root: '看板',
                                        en: 'Dashboard',
                                        ja: 'ダッシュボード'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/run/dashboard',
                                        'howto/run/dashboard',
                                        'howto/run/dashboard/trends'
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
                                        'reference/run/process',
                                        'reference/run/process-runtime',
                                        'reference/run/process-runtime-instances',
                                        'reference/run/process-runtime-incidents',
                                        'reference/run/process-called-processes',
                                        'reference/run/process-called-decisions',
                                        'reference/run/process-runtime-job-definitions',
                                        'reference/run/process-runtime-user-tasks',
                                        'reference/run/process-collaboration',
                                        'reference/run/process-history',
                                        'reference/run/process-history-instances',
                                        'reference/run/process-history-incidents',
                                        'reference/run/process-history-job-logs',
                                        'reference/run/process-history-user-operations',
                                        'reference/run/process-history-external-task-logs',
                                        'howto/run/process',
                                        'howto/run/process/view',
                                        'howto/run/process/start',
                                        'howto/run/process/suspend',
                                        'howto/run/process/migrate',
                                        'howto/run/process/modify',
                                        'howto/run/process/restart',
                                        'howto/run/process/more'
                                    ]
                                },
                                {
                                    label: '流程实例',
                                    translations: {
                                        root: '流程实例',
                                        en: 'Process Instances',
                                        ja: 'プロセスインスタンス'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/run/process-instances',
                                        'reference/run/process-instance',
                                        'reference/run/process-instance-overview',
                                        'reference/run/process-instance-runtime',
                                        'reference/run/process-instance-runtime-variables',
                                        'reference/run/process-instance-runtime-agent',
                                        'reference/run/process-instance-runtime-incidents',
                                        'reference/run/process-instance-called-processes',
                                        'reference/run/process-instance-runtime-jobs',
                                        'reference/run/process-instance-runtime-user-tasks',
                                        'reference/run/process-instance-runtime-external-tasks',
                                        'reference/run/process-instance-history',
                                        'reference/run/process-instance-history-variables',
                                        'reference/run/process-instance-history-incidents',
                                        'reference/run/process-instance-history-decisions',
                                        'reference/run/process-instance-history-job-logs',
                                        'reference/run/process-instance-history-tasks',
                                        'reference/run/process-instance-history-external-task-logs',
                                        'reference/run/process-instance-history-audit',
                                        'reference/run/process-instance-history-user-operations',
                                        'howto/run/process/find-instance',
                                        'howto/run/process/instance-runtime',
                                        'howto/run/process/instance-history'
                                    ]
                                },
                                {
                                    label: '流程分析',
                                    translations: {
                                        root: '流程分析',
                                        en: 'Process Analysis',
                                        ja: 'プロセス分析'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/run/process-analysis',
                                        'howto/run/process/analysis'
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
                                    items: [
                                        'reference/run/decision',
                                        'howto/run/decision',
                                        'howto/run/decision/simulation'
                                    ]
                                },
                                {
                                    label: '部署',
                                    translations: {
                                        root: '部署',
                                        en: 'Deployments',
                                        ja: 'デプロイ'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/run/deployment',
                                        'howto/run/deployment'
                                    ]
                                },
                                {
                                    label: 'Job执行器',
                                    translations: {
                                        root: 'Job执行器',
                                        en: 'Job Executor',
                                        ja: 'Job 実行器'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/run/job-executor',
                                        'howto/run/job'
                                    ]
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
                                        'reference/run/batch',
                                        'howto/run/batch',
                                        'howto/run/batch/track',
                                        'howto/run/batch/delete',
                                        'howto/run/batch/cleanable'
                                    ]
                                },
                                {
                                    label: '用户操作日志',
                                    translations: {
                                        root: '用户操作日志',
                                        en: 'User Operation Log',
                                        ja: 'ユーザー操作ログ'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/run/user-operation-log',
                                        'howto/run/audit'
                                    ]
                                },
                                {
                                    label: '历史清理',
                                    translations: {
                                        root: '历史清理',
                                        en: 'History Cleanup',
                                        ja: '履歴クリーンアップ'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/run/history-cleanup',
                                        'howto/run/audit/cleanup'
                                    ]
                                }
                            ]
                        },
                        {
                            // 组织管理模块：模块标识 admin（目录名也用它），
                            // 界面上叫「组织」（顶部导航抽屉入口 module.settings）。
                            // 入口是 Explanation「关于组织」，其后是公共参考与各子模块的参考、目标导向 How-to。
                            label: '组织',
                            translations: {
                                root: '组织',
                                en: 'Organization',
                                ja: '組織'
                            },
                            collapsed: true,
                            items: [
                                {
                                    label: '关于组织',
                                    translations: {
                                        root: '关于组织',
                                        en: 'About the Organization module',
                                        ja: '組織について'
                                    },
                                    slug: 'bestpractices/aboutorganization'
                                },
                                {
                                    label: '通用操作',
                                    translations: {
                                        root: '通用操作',
                                        en: 'Common tasks',
                                        ja: '共通タスク'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/admin/organization',
                                        'reference/admin/import',
                                        'howto/admin/member-import'
                                    ]
                                },
                                {
                                    label: '看板',
                                    translations: {
                                        root: '看板',
                                        en: 'Dashboard',
                                        ja: 'ダッシュボード'
                                    },
                                    collapsed: true,
                                    items: ['reference/admin/dashboard']
                                },
                                {
                                    label: '用户',
                                    translations: {
                                        root: '用户',
                                        en: 'Users',
                                        ja: 'ユーザー'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/admin/user',
                                        'howto/admin/user-create',
                                        'howto/admin/user-import',
                                        'howto/admin/user-recover'
                                    ]
                                },
                                {
                                    label: '组',
                                    translations: {
                                        root: '组',
                                        en: 'Groups',
                                        ja: 'グループ'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/admin/group',
                                        'howto/admin/group-create',
                                        'howto/admin/group-import'
                                    ]
                                },
                                {
                                    label: '租户',
                                    translations: {
                                        root: '租户',
                                        en: 'Tenants',
                                        ja: 'テナント'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/admin/tenant',
                                        'howto/admin/tenant-create',
                                        'howto/admin/tenant-import'
                                    ]
                                },
                                {
                                    label: '授权',
                                    translations: {
                                        root: '授权',
                                        en: 'Authorization',
                                        ja: '認可'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/admin/authorization',
                                        'howto/admin/authorization-grant',
                                        'howto/admin/authorization-maintain'
                                    ]
                                },
                                {
                                    label: '系统',
                                    translations: {
                                        root: '系统',
                                        en: 'System',
                                        ja: 'システム'
                                    },
                                    collapsed: true,
                                    items: [
                                        'reference/admin/system',
                                        'howto/admin/license-update'
                                    ]
                                }
                            ]
                        },
                        {
                            // 工作模块：模块标识 tasks / 文档目录 work。
                            // 产品界面与 i18n（module.tasks）里都叫「工作」；它是业务用户每天办事的地方。
                            // 分组：关于工作 + 桌面端（按左侧导航的 7 个入口分组）+ 移动端（只留一篇差异说明）。
                            label: '工作',
                            translations: {
                                root: '工作',
                                en: 'Work',
                                ja: 'ワーク'
                            },
                            collapsed: true,
                            items: [
                                {
                                    label: '关于工作',
                                    translations: {
                                        root: '关于工作',
                                        en: 'About the Work module',
                                        ja: 'ワークについて'
                                    },
                                    slug: 'bestpractices/aboutwork'
                                },
                                {
                                    label: '桌面端',
                                    translations: {
                                        root: '桌面端',
                                        en: 'Desktop',
                                        ja: 'デスクトップ'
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
                                            items: [
                                                {
                                                    label: '工作台界面参考',
                                                    translations: {
                                                        root: '工作台界面参考',
                                                        en: 'Work Hub reference',
                                                        ja: 'ワークハブ画面リファレンス'
                                                    },
                                                    slug: 'reference/work/workbench'
                                                },
                                                'howto/work/workzone'
                                            ]
                                        },
                                        {
                                            label: '收件箱',
                                            translations: {
                                                root: '收件箱',
                                                en: 'Inbox',
                                                ja: '受信トレイ'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '收件箱界面参考',
                                                    translations: {
                                                        root: '收件箱界面参考',
                                                        en: 'Inbox reference',
                                                        ja: '受信トレイ画面リファレンス'
                                                    },
                                                    slug: 'reference/work/inbox'
                                                },
                                                'howto/work/inbox',
                                                {
                                                    label: '任务详情与办理参考',
                                                    translations: {
                                                        root: '任务详情与办理参考',
                                                        en: 'Task details and handling reference',
                                                        ja: 'タスク詳細と対応リファレンス'
                                                    },
                                                    slug: 'reference/work/task-detail'
                                                },
                                                'howto/work/inbox-detail'
                                            ]
                                        },
                                        {
                                            label: '流程',
                                            translations: {
                                                root: '流程',
                                                en: 'Processes',
                                                ja: 'プロセス'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '流程目录界面参考',
                                                    translations: {
                                                        root: '流程目录界面参考',
                                                        en: 'Process catalog reference',
                                                        ja: 'プロセスカタログ画面リファレンス'
                                                    },
                                                    slug: 'reference/work/process-catalog'
                                                },
                                                'howto/work/process',
                                                {
                                                    label: '流程实例界面参考',
                                                    translations: {
                                                        root: '流程实例界面参考',
                                                        en: 'Process instances reference',
                                                        ja: 'プロセスインスタンス画面リファレンス'
                                                    },
                                                    slug: 'reference/work/process-instances'
                                                },
                                                'howto/work/process-instances'
                                            ]
                                        },
                                        {
                                            label: 'Agents',
                                            translations: {
                                                root: 'Agents',
                                                en: 'Agents',
                                                ja: 'Agents'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: 'Agents 界面参考',
                                                    translations: {
                                                        root: 'Agents 界面参考',
                                                        en: 'Agents reference',
                                                        ja: 'Agents 画面リファレンス'
                                                    },
                                                    slug: 'reference/work/agents'
                                                },
                                                'howto/work/agents'
                                            ]
                                        },
                                        {
                                            label: '应用',
                                            translations: {
                                                root: '应用',
                                                en: 'Apps',
                                                ja: 'アプリ'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '应用界面参考',
                                                    translations: {
                                                        root: '应用界面参考',
                                                        en: 'Apps reference',
                                                        ja: 'アプリ画面リファレンス'
                                                    },
                                                    slug: 'reference/work/apps'
                                                },
                                                'howto/work/apps'
                                            ]
                                        },
                                        {
                                            label: '代理授权',
                                            translations: {
                                                root: '代理授权',
                                                en: 'Delegations',
                                                ja: '代理委任'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '代理授权界面参考',
                                                    translations: {
                                                        root: '代理授权界面参考',
                                                        en: 'Delegations reference',
                                                        ja: '代理委任画面リファレンス'
                                                    },
                                                    slug: 'reference/work/delegation'
                                                },
                                                'howto/work/delegation'
                                            ]
                                        },
                                        {
                                            label: '洞察',
                                            translations: {
                                                root: '洞察',
                                                en: 'Insights',
                                                ja: 'インサイト'
                                            },
                                            collapsed: true,
                                            items: [
                                                {
                                                    label: '洞察界面参考',
                                                    translations: {
                                                        root: '洞察界面参考',
                                                        en: 'Insights reference',
                                                        ja: 'インサイト画面リファレンス'
                                                    },
                                                    slug: 'reference/work/insights'
                                                },
                                                'howto/work/insights'
                                            ]
                                        }
                                    ]
                                },
                                {
                                    label: '移动端',
                                    translations: {
                                        root: '移动端',
                                        en: 'Mobile',
                                        ja: 'モバイル'
                                    },
                                    collapsed: true,
                                    items: [
                                        {
                                            label: '移动端与桌面端的差异',
                                            translations: {
                                                root: '移动端与桌面端的差异',
                                                en: 'Mobile vs. desktop differences',
                                                ja: 'モバイル版とデスクトップ版の違い'
                                            },
                                            slug: 'reference/work/mobile'
                                        }
                                    ]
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
                        {
                            label: '工作模块界面',
                            translations: {
                                root: '工作模块界面',
                                en: 'Work module interfaces',
                                ja: 'ワークモジュールの画面'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/work', collapsed: true } }]
                        },
                        {
                            label: '工作空间与业务应用',
                            translations: {
                                root: '工作空间与业务应用',
                                en: 'Workspaces and business apps',
                                ja: 'ワークスペースと業務アプリ'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/workspace', collapsed: true } }]
                        },
                        {
                            label: '能力中心组件',
                            translations: {
                                root: '能力中心组件',
                                en: 'Capability Center components',
                                ja: 'ケイパビリティセンターのコンポーネント'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/build', collapsed: true } }]
                        },
                        {
                            label: '我的引擎',
                            translations: {
                                root: '我的引擎',
                                en: 'My Engines',
                                ja: 'マイエンジン'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/engines', collapsed: true } }]
                        },
                        {
                            label: '组织',
                            translations: {
                                root: '组织',
                                en: 'Organization',
                                ja: '組織'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/admin', collapsed: true } }]
                        },
                        {
                            label: '运行',
                            translations: {
                                root: '运行',
                                en: 'Run',
                                ja: '実行'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/run', collapsed: true } }]
                        },
                        {
                            label: 'ORI 体验实验室',
                            translations: {
                                root: 'ORI 体验实验室',
                                en: 'ORI Experience Lab',
                                ja: 'ORI エクスペリエンスラボ'
                            },
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'reference/lab', collapsed: true } }]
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
