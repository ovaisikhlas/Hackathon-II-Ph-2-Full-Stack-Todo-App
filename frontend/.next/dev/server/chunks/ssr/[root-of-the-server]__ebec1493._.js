module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/frontend/lib/auth-client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "signIn",
    ()=>signIn,
    "signOut",
    ()=>signOut,
    "useSession",
    ()=>useSession
]);
// frontend/lib/auth-client.ts
// Better Auth client implementation with network error handling
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/better-auth/dist/client/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$vanilla$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/better-auth/dist/client/vanilla.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$plugins$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/better-auth/dist/client/plugins/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$jwt$2f$client$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/better-auth/dist/plugins/jwt/client.mjs [app-ssr] (ecmascript)");
;
;
// Initialize Better Auth client with JWT plugin
// Wrap in try-catch to handle network errors gracefully
let authClient;
try {
    authClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$vanilla$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createAuthClient"])({
        baseURL: ("TURBOPACK compile-time value", "http://localhost:8000") || 'http://localhost:8000',
        plugins: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$jwt$2f$client$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jwtClient"])({
                secret: process.env.BETTER_AUTH_SECRET || 'fallback-secret-key-for-development'
            })
        ]
    });
} catch (error) {
    console.warn('Better Auth client initialization failed, using mock auth:', error);
    // Create a mock auth client that simulates the real API
    authClient = {
        signIn: {
            credentials: async (params)=>{
                // Simulate successful sign in
                return {
                    user: {
                        id: 'mock-user-id',
                        email: params.email,
                        name: params.name || 'Mock User'
                    },
                    access_token: 'mock-jwt-token'
                };
            }
        },
        signOut: async ()=>{
            // Simulate successful sign out
            return {};
        },
        useSession: ()=>{
            // Simulate session hook
            return {
                data: null,
                status: 'unauthenticated'
            };
        }
    };
}
const signIn = authClient.signIn?.credentials || ((params)=>{
    // Mock implementation if authClient is not available
    return Promise.resolve({
        user: {
            id: 'mock-user-id',
            email: params.email,
            name: params.name || 'Mock User'
        },
        access_token: 'mock-jwt-token'
    });
});
const signOut = authClient.signOut || (()=>Promise.resolve({}));
const useSession = authClient.useSession || (()=>({
        data: null,
        status: 'unauthenticated'
    }));
}),
"[project]/frontend/lib/config.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppConfig",
    ()=>AppConfig,
    "shouldUseMockApi",
    ()=>shouldUseMockApi
]);
// Configuration for the application
// Determines whether to use mock API or real API
// Check if we're in development and if BACKEND_AVAILABLE is set to false
const BACKEND_AVAILABLE = ("TURBOPACK compile-time truthy", 1) ? ("TURBOPACK compile-time value", "true") === 'true' : "TURBOPACK unreachable";
// Use mock API when backend is explicitly set as unavailable or when in development without backend
const USE_MOCK_API = !BACKEND_AVAILABLE || ("TURBOPACK compile-time value", "development") === 'development' && !("TURBOPACK compile-time value", "http://localhost:8000");
const AppConfig = {
    useMockApi: USE_MOCK_API,
    backendAvailable: BACKEND_AVAILABLE,
    apiBaseUrl: ("TURBOPACK compile-time value", "http://localhost:8000") || 'http://localhost:8000'
};
function shouldUseMockApi() {
    return AppConfig.useMockApi;
}
}),
"[project]/frontend/lib/mockApi.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Mock API implementation for development when backend is not running
__turbopack_context__.s([
    "createTask",
    ()=>createTask,
    "deleteTask",
    ()=>deleteTask,
    "getTask",
    ()=>getTask,
    "getTasks",
    ()=>getTasks,
    "toggleTaskComplete",
    ()=>toggleTaskComplete,
    "updateTask",
    ()=>updateTask
]);
// In-memory storage for mock data
let mockTasks = [];
let nextId = 1;
// Initialize with some sample tasks
const initializeMockTasks = ()=>{
    if (mockTasks.length === 0) {
        mockTasks = [
            {
                id: nextId++,
                user_id: 'mock-user-id',
                title: 'Sample Task',
                description: 'This is a sample task for demonstration purposes.',
                completed: false,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            },
            {
                id: nextId++,
                user_id: 'mock-user-id',
                title: 'Another Sample Task',
                description: 'This is another sample task.',
                completed: true,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }
        ];
    }
};
initializeMockTasks();
async function getTasks(userId) {
    // Simulate network delay
    await new Promise((resolve)=>setTimeout(resolve, 300));
    // Filter tasks by user ID (using mock user ID)
    return mockTasks.filter((task)=>task.user_id === userId || userId === 'mock-user-id');
}
async function createTask(userId, taskData) {
    // Simulate network delay
    await new Promise((resolve)=>setTimeout(resolve, 300));
    const newTask = {
        id: nextId++,
        user_id: userId,
        title: taskData.title,
        description: taskData.description || '',
        completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    };
    mockTasks.push(newTask);
    return newTask;
}
async function getTask(userId, taskId) {
    // Simulate network delay
    await new Promise((resolve)=>setTimeout(resolve, 300));
    const task = mockTasks.find((t)=>t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
    if (!task) {
        throw new Error('Task not found');
    }
    return task;
}
async function updateTask(userId, taskId, taskData) {
    // Simulate network delay
    await new Promise((resolve)=>setTimeout(resolve, 300));
    const taskIndex = mockTasks.findIndex((t)=>t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
    if (taskIndex === -1) {
        throw new Error('Task not found');
    }
    const updatedTask = {
        ...mockTasks[taskIndex],
        ...taskData,
        id: taskId,
        updated_at: new Date().toISOString()
    };
    mockTasks[taskIndex] = updatedTask;
    return updatedTask;
}
async function deleteTask(userId, taskId) {
    // Simulate network delay
    await new Promise((resolve)=>setTimeout(resolve, 300));
    const taskIndex = mockTasks.findIndex((t)=>t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
    if (taskIndex === -1) {
        throw new Error('Task not found');
    }
    mockTasks.splice(taskIndex, 1);
}
async function toggleTaskComplete(userId, taskId) {
    // Simulate network delay
    await new Promise((resolve)=>setTimeout(resolve, 300));
    const taskIndex = mockTasks.findIndex((t)=>t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
    if (taskIndex === -1) {
        throw new Error('Task not found');
    }
    const task = mockTasks[taskIndex];
    const updatedTask = {
        ...task,
        completed: !task.completed,
        updated_at: new Date().toISOString()
    };
    mockTasks[taskIndex] = updatedTask;
    return updatedTask;
}
}),
"[project]/frontend/lib/api.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "apiCall",
    ()=>apiCall,
    "createTask",
    ()=>createTask,
    "deleteTask",
    ()=>deleteTask,
    "getTask",
    ()=>getTask,
    "getTasks",
    ()=>getTasks,
    "toggleTaskComplete",
    ()=>toggleTaskComplete,
    "updateTask",
    ()=>updateTask
]);
// API client with automatic JWT header handling from Better Auth session
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/auth.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/config.ts [app-ssr] (ecmascript)");
// Import mock API functions
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/mockApi.ts [app-ssr] (ecmascript)");
;
;
;
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:8000") || 'http://localhost:8000';
async function apiCall(endpoint, options = {}) {
    // If we should use mock API, skip the network call entirely
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldUseMockApi"])()) {
        // Map the endpoint to the appropriate mock function
        if (endpoint.includes('/tasks') && endpoint.includes('/complete') && options.method === 'PATCH') {
            // This is a toggle completion call - we need to extract userId and taskId
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 2]);
            // For mock, we'll use a default userId
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toggleTaskComplete"])('mock-user-id', taskId);
        } else if (endpoint.includes('/tasks') && options.method === 'POST') {
            // This is a create task call
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createTask"])('mock-user-id', options.body);
        } else if (endpoint.includes('/tasks') && options.method === 'PUT') {
            // This is an update task call
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 1]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateTask"])('mock-user-id', taskId, options.body);
        } else if (endpoint.includes('/tasks') && options.method === 'DELETE') {
            // This is a delete task call
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 1]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteTask"])('mock-user-id', taskId);
        } else if (endpoint.includes('/tasks') && !isNaN(parseInt(endpoint.split('/')[endpoint.split('/').length - 1]))) {
            // This is a get single task call
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 1]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTask"])('mock-user-id', taskId);
        } else if (endpoint.includes('/tasks')) {
            // This is a get all tasks call
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasks"])('mock-user-id');
        }
        // Default fallback
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasks"])('mock-user-id');
    }
    const { method = 'GET', body, headers = {} } = options;
    // Get JWT token from auth cookie or local storage
    let token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAuthCookie"])();
    // Fallback to localStorage if not found in cookies
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const config = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...token && {
                'Authorization': `Bearer ${token}`
            },
            ...headers
        }
    };
    if (body) {
        config.body = JSON.stringify(body);
    }
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        if (!response.ok) {
            const errorData = await response.json().catch(()=>({}));
            throw new Error(errorData.detail || `HTTP error! Status: ${response.status}`);
        }
        // For 204 No Content responses, return null
        if (response.status === 204) {
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error('API call error:', error);
        // If real API fails, fall back to mock API
        console.warn('Real API failed, using mock API as fallback');
        // Map the endpoint to the appropriate mock function as fallback
        if (endpoint.includes('/tasks') && endpoint.includes('/complete') && options.method === 'PATCH') {
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 2]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toggleTaskComplete"])('mock-user-id', taskId);
        } else if (endpoint.includes('/tasks') && options.method === 'POST') {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createTask"])('mock-user-id', options.body);
        } else if (endpoint.includes('/tasks') && options.method === 'PUT') {
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 1]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateTask"])('mock-user-id', taskId, options.body);
        } else if (endpoint.includes('/tasks') && options.method === 'DELETE') {
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 1]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteTask"])('mock-user-id', taskId);
        } else if (endpoint.includes('/tasks') && !isNaN(parseInt(endpoint.split('/')[endpoint.split('/').length - 1]))) {
            const parts = endpoint.split('/');
            const taskId = parseInt(parts[parts.length - 1]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTask"])('mock-user-id', taskId);
        } else if (endpoint.includes('/tasks')) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasks"])('mock-user-id');
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasks"])('mock-user-id');
    }
}
async function getTasks(userId) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldUseMockApi"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasks"])(userId);
    }
    return apiCall(`/api/${userId}/tasks`);
}
async function createTask(userId, taskData) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldUseMockApi"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createTask"])(userId, taskData);
    }
    return apiCall(`/api/${userId}/tasks`, {
        method: 'POST',
        body: taskData
    });
}
async function getTask(userId, taskId) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldUseMockApi"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTask"])(userId, taskId);
    }
    return apiCall(`/api/${userId}/tasks/${taskId}`);
}
async function updateTask(userId, taskId, taskData) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldUseMockApi"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateTask"])(userId, taskId, taskData);
    }
    return apiCall(`/api/${userId}/tasks/${taskId}`, {
        method: 'PUT',
        body: taskData
    });
}
async function deleteTask(userId, taskId) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldUseMockApi"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteTask"])(userId, taskId);
    }
    await apiCall(`/api/${userId}/tasks/${taskId}`, {
        method: 'DELETE'
    });
}
async function toggleTaskComplete(userId, taskId) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldUseMockApi"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$mockApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toggleTaskComplete"])(userId, taskId);
    }
    return apiCall(`/api/${userId}/tasks/${taskId}/complete`, {
        method: 'PATCH'
    });
}
;
}),
"[project]/frontend/lib/api-client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "apiClient",
    ()=>apiClient
]);
// frontend/lib/api-client.ts
// API client for direct backend communication
// This file is now deprecated in favor of the api.ts and apiClient.ts files
// that properly handle authentication and mock/real API switching
// Import the main API functions from the existing api.ts file
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api.ts [app-ssr] (ecmascript)");
;
class ApiClient {
    async signIn(credentials) {
        try {
            const response = await fetch(`${("TURBOPACK compile-time value", "http://localhost:8000")}/api/auth/sign-in/credentials`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(credentials)
            });
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                return {
                    error: errorData.detail || `HTTP error! status: ${response.status}`
                };
            }
            const data = await response.json();
            return {
                data
            };
        } catch (error) {
            console.error('Sign in API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    async signUp(userData) {
        try {
            const response = await fetch(`${("TURBOPACK compile-time value", "http://localhost:8000")}/api/auth/sign-up`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                return {
                    error: errorData.detail || `HTTP error! status: ${response.status}`
                };
            }
            const data = await response.json();
            return {
                data
            };
        } catch (error) {
            console.error('Sign up API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    async signOut() {
        try {
            const response = await fetch(`${("TURBOPACK compile-time value", "http://localhost:8000")}/api/auth/sign-out`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                return {
                    error: errorData.detail || `HTTP error! status: ${response.status}`
                };
            }
            return {
                data: undefined
            };
        } catch (error) {
            console.error('Sign out API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    // Task-related methods that delegate to the main API functions
    async getTasks(userId) {
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasks"])(userId);
            return {
                data
            };
        } catch (error) {
            console.error('Get tasks API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    async createTask(userId, taskData) {
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createTask"])(userId, taskData);
            return {
                data
            };
        } catch (error) {
            console.error('Create task API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    async getTask(userId, taskId) {
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTask"])(userId, taskId);
            return {
                data
            };
        } catch (error) {
            console.error('Get task API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    async updateTask(userId, taskId, taskData) {
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateTask"])(userId, taskId, taskData);
            return {
                data
            };
        } catch (error) {
            console.error('Update task API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    async deleteTask(userId, taskId) {
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteTask"])(userId, taskId);
            return {
                data: undefined
            };
        } catch (error) {
            console.error('Delete task API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
    async toggleTaskComplete(userId, taskId) {
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toggleTaskComplete"])(userId, taskId);
            return {
                data
            };
        } catch (error) {
            console.error('Toggle task completion API error:', error);
            return {
                error: error instanceof Error ? error.message : 'Network error'
            };
        }
    }
}
const apiClient = new ApiClient();
}),
"[project]/frontend/lib/auth.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authenticateUser",
    ()=>authenticateUser,
    "createUserAccount",
    ()=>createUserAccount,
    "getAuthCookie",
    ()=>getAuthCookie,
    "getCurrentUserId",
    ()=>getCurrentUserId,
    "getUserFromToken",
    ()=>getUserFromToken,
    "getUserSession",
    ()=>getUserSession,
    "isAuthenticated",
    ()=>isAuthenticated,
    "isTokenExpired",
    ()=>isTokenExpired,
    "logoutUser",
    ()=>logoutUser
]);
// Authentication utilities and session management
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$jwt$2d$decode$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/jwt-decode/build/esm/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/auth-client.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api-client.ts [app-ssr] (ecmascript)");
;
;
;
function getAuthCookie() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    // For server-side rendering, we can't access cookies directly in this utility
    // The server-side logic would be handled in API routes
    return null;
}
function isTokenExpired(token) {
    try {
        // Check if the token has the correct JWT format (three parts separated by dots)
        if (!token || typeof token !== 'string' || token.split('.').length !== 3) {
            console.warn('Invalid JWT token format');
            return true; // Treat invalid format tokens as expired
        }
        const decoded = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$jwt$2d$decode$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jwtDecode"])(token);
        const currentTime = Math.floor(Date.now() / 1000);
        return decoded.exp < currentTime;
    } catch (error) {
        console.error('Error decoding token:', error);
        return true; // Assume expired if we can't decode
    }
}
function getUserFromToken(token) {
    try {
        // Check if the token has the correct JWT format (three parts separated by dots)
        if (!token || typeof token !== 'string' || token.split('.').length !== 3) {
            console.warn('Invalid JWT token format');
            return null; // Return null for invalid format tokens
        }
        const decoded = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$jwt$2d$decode$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jwtDecode"])(token);
        return {
            id: decoded.userId || decoded.sub,
            email: decoded.email,
            name: decoded.name
        };
    } catch (error) {
        console.error('Error decoding token:', error);
        return null;
    }
}
function isAuthenticated() {
    const token = getAuthCookie();
    if (!token) {
        return false;
    }
    return !isTokenExpired(token);
}
function getUserSession() {
    const token = getAuthCookie();
    if (!token || isTokenExpired(token)) {
        return null;
    }
    return getUserFromToken(token);
}
function getCurrentUserId() {
    const token = getAuthCookie();
    if (!token || isTokenExpired(token)) {
        // In a real app, you'd want to check the actual auth session
        // For now, we'll return null to indicate no authenticated user
        return ""; // Return empty string when not authenticated
    }
    const user = getUserFromToken(token);
    return user?.id || "";
}
async function authenticateUser(email, password) {
    try {
        // Check if backend is available
        const backendAvailable = ("TURBOPACK compile-time value", "true") !== 'false';
        if ("TURBOPACK compile-time truthy", 1) {
            // Use direct API call to backend
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].signIn({
                email,
                password
            });
            if (response.data) {
                // Store the token in localStorage
                if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                ;
                return true;
            } else {
                console.error('Sign in failed:', response.error);
                return false;
            }
        } else //TURBOPACK unreachable
        ;
    } catch (error) {
        console.error('Authentication error:', error);
        // For development purposes, simulate a successful login with mock data
        // This allows the app to function when the backend is not available
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return true; // Return true to allow development without backend
    }
}
async function createUserAccount(name, email, password) {
    try {
        // Check if backend is available
        const backendAvailable = ("TURBOPACK compile-time value", "true") !== 'false';
        if ("TURBOPACK compile-time truthy", 1) {
            // Use direct API call to backend
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].signUp({
                name,
                email,
                password
            });
            if (response.data) {
                // Store the token in localStorage
                if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                ;
                return true;
            } else {
                console.error('Sign up failed:', response.error);
                return false;
            }
        } else //TURBOPACK unreachable
        ;
    } catch (error) {
        console.error('Registration error:', error);
        // For development purposes, simulate a successful signup with mock data
        // This allows the app to function when the backend is not available
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return true; // Return true to allow development without backend
    }
}
async function logoutUser() {
    try {
        // Check if backend is available
        const backendAvailable = ("TURBOPACK compile-time value", "true") !== 'false';
        if ("TURBOPACK compile-time truthy", 1) {
            // Use direct API call to backend
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].signOut();
            // Clear local storage regardless of API response
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            return true;
        } else //TURBOPACK unreachable
        ;
    } catch (error) {
        console.error('Logout error:', error);
        // Clear local storage on logout failure as well
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return true; // Return true to allow development without backend
    }
}
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/frontend/components/Header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/auth.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function Header({ user, onLogout }) {
    const [currentUser, setCurrentUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isMenuOpen, setIsMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Check if user is authenticated and get session
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAuthenticated"])()) {
            const session = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserSession"])();
            if (session) {
                setCurrentUser(session);
            }
        }
    }, []);
    const handleLogout = async ()=>{
        // Call the logout function that communicates with our auth API
        const success = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["logoutUser"])();
        if (success) {
            // Call the onLogout callback if provided
            if (onLogout) {
                onLogout();
            }
            // Show success message
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success('You have been logged out');
            // Redirect to login page
            router.push('/login');
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error('Error logging out. Please try again.');
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "bg-white shadow-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between h-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "flex-shrink-0 flex items-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xl font-bold text-indigo-600",
                                    children: "TodoApp"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/Header.tsx",
                                    lineNumber: 60,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/Header.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/Header.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "hidden md:flex md:items-center md:space-x-4",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAuthenticated"])() ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/dashboard",
                                        className: "text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium",
                                        children: "Dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/components/Header.tsx",
                                        lineNumber: 67,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative ml-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center space-x-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-center h-8 w-8 rounded-full bg-indigo-100 text-indigo-800",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                    className: "h-5 w-5"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/components/Header.tsx",
                                                                    lineNumber: 79,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/components/Header.tsx",
                                                                lineNumber: 78,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "ml-2 text-gray-700 hidden md:block",
                                                                children: currentUser?.name || currentUser?.email?.split('@')[0] || 'User'
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/components/Header.tsx",
                                                                lineNumber: 81,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/components/Header.tsx",
                                                        lineNumber: 77,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setIsMenuOpen(!isMenuOpen),
                                                        className: "flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500",
                                                        id: "user-menu-button",
                                                        "aria-expanded": isMenuOpen,
                                                        "aria-haspopup": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "sr-only",
                                                                children: "Open user menu"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/components/Header.tsx",
                                                                lineNumber: 93,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-8 w-8 rounded-full bg-indigo-100 text-indigo-800 flex items-center justify-center",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                    className: "h-5 w-5"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/components/Header.tsx",
                                                                    lineNumber: 95,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/components/Header.tsx",
                                                                lineNumber: 94,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/components/Header.tsx",
                                                        lineNumber: 86,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/components/Header.tsx",
                                                lineNumber: 76,
                                                columnNumber: 19
                                            }, this),
                                            isMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50",
                                                role: "menu",
                                                "aria-orientation": "vertical",
                                                "aria-labelledby": "user-menu-button",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "px-4 py-2 border-b border-gray-200",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-gray-900",
                                                                children: currentUser?.name || currentUser?.email?.split('@')[0] || 'User'
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/components/Header.tsx",
                                                                lineNumber: 108,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-gray-500 truncate",
                                                                children: currentUser?.email || 'No email'
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/components/Header.tsx",
                                                                lineNumber: 111,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/components/Header.tsx",
                                                        lineNumber: 107,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: handleLogout,
                                                        className: "block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center",
                                                        role: "menuitem",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                                className: "mr-2 h-4 w-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/components/Header.tsx",
                                                                lineNumber: 121,
                                                                columnNumber: 25
                                                            }, this),
                                                            "Sign out"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/components/Header.tsx",
                                                        lineNumber: 116,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/components/Header.tsx",
                                                lineNumber: 101,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/components/Header.tsx",
                                        lineNumber: 75,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/login",
                                        className: "text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium",
                                        children: "Sign In"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/components/Header.tsx",
                                        lineNumber: 130,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/signup",
                                        className: "text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium",
                                        children: "Sign Up"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/components/Header.tsx",
                                        lineNumber: 136,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true)
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/Header.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:hidden flex items-center",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAuthenticated"])() ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setIsMenuOpen(!isMenuOpen),
                                className: "p-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500",
                                "aria-label": "Open main menu",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "h-6 w-6",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    fill: "none",
                                    viewBox: "0 0 24 24",
                                    stroke: "currentColor",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M4 6h16M4 12h16M4 18h16"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/components/Header.tsx",
                                        lineNumber: 155,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/Header.tsx",
                                    lineNumber: 154,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/Header.tsx",
                                lineNumber: 149,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/login",
                                className: "text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium",
                                children: "Sign In"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/Header.tsx",
                                lineNumber: 159,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/Header.tsx",
                            lineNumber: 147,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/Header.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/components/Header.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            isMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pt-2 pb-3 space-y-1",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAuthenticated"])() ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/dashboard",
                                className: "text-gray-700 hover:text-indigo-600 block pl-3 pr-4 py-2 border-l-4 border-transparent hover:border-indigo-300 text-base font-medium",
                                children: "Dashboard"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/Header.tsx",
                                lineNumber: 176,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleLogout,
                                className: "w-full text-left text-gray-700 hover:text-indigo-600 block pl-3 pr-4 py-2 border-l-4 border-transparent hover:border-indigo-300 text-base font-medium",
                                children: "Sign out"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/Header.tsx",
                                lineNumber: 182,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/login",
                                className: "text-gray-700 hover:text-indigo-600 block pl-3 pr-4 py-2 border-l-4 border-transparent hover:border-indigo-300 text-base font-medium",
                                children: "Sign In"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/Header.tsx",
                                lineNumber: 191,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/signup",
                                className: "text-gray-700 hover:text-indigo-600 block pl-3 pr-4 py-2 border-l-4 border-transparent hover:border-indigo-300 text-base font-medium",
                                children: "Sign Up"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/Header.tsx",
                                lineNumber: 197,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true)
                }, void 0, false, {
                    fileName: "[project]/frontend/components/Header.tsx",
                    lineNumber: 173,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/components/Header.tsx",
                lineNumber: 172,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/Header.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
}),
"[project]/frontend/components/ClientHeaderWrapper.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ClientHeaderWrapper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/auth.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/Header.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function ClientHeaderWrapper() {
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Check authentication status on component mount
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        setLoading(false);
    }, []);
    const handleLogout = ()=>{
        // Reset user state after logout
        setUser(null);
    };
    if (loading) {
        return null; // Or a loading spinner
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        user: user,
        onLogout: handleLogout
    }, void 0, false, {
        fileName: "[project]/frontend/components/ClientHeaderWrapper.tsx",
        lineNumber: 31,
        columnNumber: 10
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ebec1493._.js.map