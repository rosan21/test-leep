# Report Flow

## Example: Grade 6

1. First the user (admin/teacher) accesses the report by navigating to <http://localhost:3000/api/report/grade-6/chapter-1>.
    - Add query params as per required. (school_id, section, teacher_name)
    - This will return response in JSON format telling that the request is pending admin approval.

    ```json
    {
        "success": true,
        "message": "Request is pending admin approval. You will be notified once it's processed.",
        "data": {
            "requestId": "fe5a27e9-6b67-11f0-974a-0affe924afdf",
            "estimatedProcessingTime": "5-10 minutes",
            "checkStatusUrl": "/api/admin/pending-requests/fe5a27e9-6b67-11f0-974a-0affe924afdf"
        },
        "meta": {
            "timestamp": "2025-07-28T04:04:43.621Z",
            "status": "pending"
        }
    }
    ```

2. The request is stored in the database with a status of "pending" and a unique request ID.

3. Admin can list all the requests, filter by status. The statuses are "pending", "approved", "rejected".
    - Listing API: GET: <http://localhost:3000/api/admin/pending-requests>
    - The response will be like below:

    ```json
    {
        "success": true,
        "message": "Pending requests retrieved successfully",
        "data": {
            "requests": [
                {
                    "id": "55c20b84-7265-4235-925d-737274fd4dcc",
                    "method": "GET",
                    "path": "/grade-9/chapter-1",
                    "params": {},
                    "query": {
                        "school_id": "1"
                    },
                    "body": {},
                    "headers": {
                        "authorization": "Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImFkbWluLTAwMSIsImVtYWlsIjoiYWRtaW5AZXhhbXBsZS5jb20iLCJyb2xlIjpbImFkbWluaXN0cmF0b3IiXSwiaWF0IjoxNzU0NDU3MTM1fQ.HLuLAnnJoiykVkY_GpPSx57AEHREHFyobpYIRa_Oqmra-eFB1yeC_UUARsHmJk7FMp_oM4y9GlBZa23DXnx2sQeT2jkYrpmknCHlSjbEcVS805EC4xO63f87Ou0nl_jWRZkYFRJ71-chMNKkhPLiIAt88PPaj2SomrG7n3DYqBLXDYpCfB8JXT8gwMg5txnWFU_0pAnfVNFloqafzU-HxZ5-SXlFeqkf-KRLxbX8xyx_esWV1GxI31kPf1skIrsjuP70-cZvjnTy7vUFbojdVZVMjmgUYzYzFnBGGgD1w8_W0C3T1DE9xrXJF2HINMTNEyUYRI2JBASLW-lJIS8TnA",
                        "user-agent": "PostmanRuntime/7.45.0",
                        "accept": "*/*",
                        "cache-control": "no-cache",
                        "postman-token": "5bb4d973-8fab-4916-a26f-c8442d959c12",
                        "host": "localhost:3000",
                        "accept-encoding": "gzip, deflate, br",
                        "connection": "keep-alive"
                    },
                    "ip": "::1",
                    "original_url": "/api/report/grade-9/chapter-1?school_id=1",
                    "status": "PENDING",
                    "created_at": "2025-08-15T09:24:00.000Z",
                    "updated_at": "2025-08-15T09:24:00.000Z"
                },...
            ],
            "pagination": {
                "page": 1,
                "limit": 10,
                "total": 3,
                "totalPages": 1
            }
        },
        "meta": {
            "timestamp": "2025-09-21T07:51:22.654Z"
        }
    }
    ```

4. Admin reviews the request by clicking individually by id (<http://localhost:3000/api/admin/request/{{REPORT_REQUEST_ID}}>).

5. Admin can approve or reject the request.
    - Approve API: POST: <http://localhost:3000/api/admin/approve/{{REPORT_REQUEST_ID}}>
    - Reject API: POST: <http://localhost:3000/api/admin/reject/{{REPORT_REQUEST_ID}}>
    - The response will be like below:

    ```json
    {
        "success": true,
        "message": "Request accepted/rejected successfully",
        "data": {
            "requestId": "ff97beec-545b-4c9e-a1f8-0cafeb5ff6d2",
            "rejectedAt": "2025-07-28T07:51:48.281Z"
        },
        "meta": {
            "timestamp": "2025-07-28T07:51:48.282Z"
        }
    }
    ```

6. Once the request is approved, a background job is triggered to process the report generation. And if the request is rejected, the user is notified with the rejection reason.
    - The status of the request is updated to "approved" or "rejected" in the database.
    - An email is sent to the user notifying them of the approval or rejection.
