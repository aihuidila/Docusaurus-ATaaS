---
sidebar_position: 1
title: AI 模型接口
description: AI 能力调用接口
---

# AI 模型接口

AI 模型接口提供各种 AI 能力的调用，兼容 OpenAI API 格式。所有接口均通过 ATaaS 网关进行路由、负载均衡和限流。

## 基础 URL

```http
https://<your-domain>/v1
```

## 认证

所有请求需要在 Header 中携带 API Key：

```http
Authorization: Bearer <your-api-key>
```

## 接口列表

| 接口 | 方法 | 路径 |
|------|------|------|
| [模型列表](./模型列表) | `GET` | `/v1/models` |
| [聊天](./聊天/原生Claude格式) | `POST` | `/v1/chat/completions`、`/v1/messages` |
| [补全](./补全) | `POST` | `/v1/completions` |
| [嵌入](./嵌入) | `POST` | `/v1/embeddings` |
| [重排序](./重排序) | `POST` | `/v1/rerank` |
| [审查](./审查) | `POST` | `/v1/moderations` |
| [音频](./音频) | `POST` | `/v1/audio/transcriptions`、`/v1/audio/speech` |
| [实时语音](./实时语音) | `WebSocket` | `/v1/realtime` |
| [图像](./图像) | `POST` | `/v1/images/generations` |
| [视频](./视频) | `POST` | `/v1/video/generations` |