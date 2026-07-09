#!/bin/bash
cd "$(dirname "$0")"
nohup npm start > server.log 2>&1 &
echo "Server started on http://localhost:3456"
echo "Log: server.log"
echo "To stop: kill $(jobs -p) 或 pkill -f 'docusaurus start'"