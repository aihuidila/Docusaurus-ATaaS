---
sidebar_position: 2
title: 原生 OpenAI 格式
description: OpenAI Chat Completions API 兼容格式
---

# 原生 OpenAI 格式

兼容 OpenAI Chat Completions API 格式的请求转发。

## Endpoint

```http
POST /v1/chat/completions
```

## Request Body

| 参数 | 必填 | 类型 | 说明 |
|------|------|------|------|
| `model` | **是** | `string` | 模型名称 |
| `messages` | **是** | `array<object>` | 消息列表 |
| `max_tokens` | 否 | `integer` | 最大输出 Token 数 |
| `temperature` | 否 | `number` | 采样温度 |
| `top_p` | 否 | `number` | 核采样参数 |
| `stream` | 否 | `boolean` | 是否流式输出 |
| `stop` | 否 | `string` \| `array<string>` | 停止序列 |
| `tools` | 否 | `array<object>` | 工具定义 |
| `tool_choice` | 否 | `string` \| `object` | 工具选择策略 |