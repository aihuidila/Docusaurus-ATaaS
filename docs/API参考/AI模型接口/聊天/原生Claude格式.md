---
sidebar_position: 3
title: 原生 Claude 格式
description: Anthropic Claude Messages API 兼容格式
---

# 原生 Claude 格式

Anthropic Claude Messages API 格式的请求转发。需要在请求头中包含 `anthropic-version`。

## Endpoint

```http
POST /v1/messages
```

## Header Parameters

| 参数 | 必填 | 类型 | 说明 |
|------|------|------|------|
| `anthropic-version` | **是** | `string` | API 版本，例如 `2023-06-01` |
| `x-api-key` | 否 | `string` | Anthropic API Key |

## Request Body

| 参数 | 必填 | 类型 | 说明 |
|------|------|------|------|
| `model` | **是** | `string` | 模型名称 |
| `messages` | **是** | `array<object>` | 消息列表 |
| `system` | 否 | `string` | 系统提示词 |
| `max_tokens` | **是** | `integer` | 最大输出 Token 数 |
| `temperature` | 否 | `number` | 采样温度 |
| `stream` | 否 | `boolean` | 是否流式输出 |