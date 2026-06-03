# JSON-RPC IPC Contract v0

## Transport
stdio (stdin/stdout), newline-delimited JSON-RPC 2.0.

## Methods

### search
- **Request:** `{"jsonrpc":"2.0","id":1,"method":"search","params":{"q":"translate","kind":"skill","trust_state":"signed","category":"ai"}}`
- **Response:** `{"jsonrpc":"2.0","id":1,"result":{"results":[...],"total":42}}`

### get_detail
- **Request:** `{"jsonrpc":"2.0","id":2,"method":"get_detail","params":{"canonical":"owner/name"}}`
- **Response:** `{"jsonrpc":"2.0","id":2,"result":{...listing...}}`

### get_trust_badges
- **Request:** `{"jsonrpc":"2.0","id":3,"method":"get_trust_badges"}`
- **Response:** `{"jsonrpc":"2.0","id":3,"result":{"discovered":{...},"pending_review":{...},"verified":{...},"signed":{...},"deprecated":{...}}}`

### install
- **Request:** `{"jsonrpc":"2.0","id":4,"method":"install","params":{"canonical":"owner/name"}}`
- **Response:** `{"jsonrpc":"2.0","id":4,"result":{"install_id":"...","status":"started"}}`
- **Progress events:** `{"jsonrpc":"2.0","method":"install_progress","params":{"install_id":"...","progress":50,"message":"Downloading..."}}`

### get_score_breakdown
- **Request:** `{"jsonrpc":"2.0","id":5,"method":"get_score_breakdown","params":{"canonical":"owner/name"}}`
- **Response:** `{"jsonrpc":"2.0","id":5,"result":[{"factor":"Completeness","weight":18,"score":14,"hint":null},...]}`
