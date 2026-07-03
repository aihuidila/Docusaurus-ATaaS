---
sidebar_position: 4
title: 原生 Gemini 格式
description: Google Gemini API 兼容格式
---

# 原生 Gemini 格式

兼容 Google Gemini API 格式的请求转发。

## Endpoint

```http
POST /v1/models/{model_id}:generateContent
POST /v1/models/{model_id}:streamGenerateContent
```

## 非流式生成

```http
POST /v1/models/{model_id}:generateContent
```

## 流式生成

```http
POST /v1/models/{model_id}:streamGenerateContent
```

## Request Body

| 参数 | 必填 | 类型 | 说明 |
|------|------|------|------|
| `contents` | **是** | `array<object>` | 对话内容 |
| `systemInstruction` | 否 | `object` | 系统指令 |
| `generationConfig` | 否 | `object` | 生成配置 |