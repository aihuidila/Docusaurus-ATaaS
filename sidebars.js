// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 * - create an ordered group of docs
 * - render a sidebar for each doc of that group
 * - provide next/previous navigation
 *
 * The sidebars can be generated from the filesystem, or explicitly defined here.
 *
 * Create as many sidebars as you want.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // 使用指南侧边栏
  guideSidebar: [
    {
      type: 'category',
      label: 'ATaaS使用指南',
      items: [
        {
          type: 'category',
          label: '功能指南',
          items: [
            {
              type: 'category',
              label: '管理员指南',
              items: [
                'ATaaS使用指南/功能指南/管理员指南/渠道管理',
                'ATaaS使用指南/功能指南/管理员指南/用户管理',
                'ATaaS使用指南/功能指南/管理员指南/日志与统计',
                'ATaaS使用指南/功能指南/管理员指南/系统设置',
                'ATaaS使用指南/功能指南/管理员指南/系统设置详细配置',
                'ATaaS使用指南/功能指南/管理员指南/性能监控',
              ],
            },
          ],
        },
      ],
    },
  ],

  // API 参考侧边栏
  apiSidebar: [
    {
      type: 'category',
      label: 'API 参考',
      collapsible: true,
      collapsed: false,
      link: {
        type: 'doc',
        id: 'API参考/index',
      },
      items: [
        {
          type: 'category',
          label: 'AI 模型接口',
          collapsible: true,
          collapsed: false,
          link: {
            type: 'doc',
            id: 'API参考/AI模型接口/index',
          },
          items: [
            'API参考/AI模型接口/模型列表',
            {
              type: 'category',
              label: '聊天（Chat）',
              collapsible: true,
              collapsed: true,
              items: [
                'API参考/AI模型接口/聊天/原生OpenAI格式',
                'API参考/AI模型接口/聊天/原生Claude格式',
                'API参考/AI模型接口/聊天/原生Gemini格式',
              ],
            },
            'API参考/AI模型接口/补全',
            'API参考/AI模型接口/嵌入',
            'API参考/AI模型接口/重排序',
            'API参考/AI模型接口/审查',
            'API参考/AI模型接口/音频',
            'API参考/AI模型接口/实时语音',
            'API参考/AI模型接口/图像',
            'API参考/AI模型接口/视频',
          ],
        },
      ],
    },
  ],
};

export default sidebars;