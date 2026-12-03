#!/bin/bash
cd "$(dirname "$0")"
echo "MERROR running at http://localhost:5173  (close this window to stop)"
(sleep 1; open http://localhost:5173) &
python3 server.py
