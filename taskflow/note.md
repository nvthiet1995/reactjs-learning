Mock api without backend:
```shell
npm run api
```

Test api:

```shell
# Lấy danh sách
curl.exe http://localhost:3001/tasks

# Lấy một task
curl.exe http://localhost:3001/tasks/4

# Thêm mới (POST)
curl.exe -X POST http://localhost:3001/tasks -H "Content-Type: application/json" -d '{\"title\":\"Learn Zustand\",\"done\":false,\"priority\":\"medium\",\"description\":\"Step 9\"}'

# Thay toàn bộ (PUT) - phải gửi đủ các trường, thiếu sẽ bị mất
curl.exe -X PUT http://localhost:3001/tasks/4 -H "Content-Type: application/json" -d '{\"title\":\"Learn React Query\",\"done\":true,\"priority\":\"high\",\"description\":\"Step 8 done\"}'

# Sửa một phần (PATCH)
curl.exe -X PATCH http://localhost:3001/tasks/4 -H "Content-Type: application/json" -d '{\"done\":true}'

# Xoá (DELETE)
curl.exe -X DELETE http://localhost:3001/tasks/4
```

Lưu ý (PowerShell): dùng `curl.exe` chứ không phải `curl` (alias của Invoke-WebRequest), và escape nháy kép trong JSON bằng `\"`.