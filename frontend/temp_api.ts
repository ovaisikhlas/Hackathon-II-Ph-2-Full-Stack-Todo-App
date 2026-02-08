// API client for interacting with the backend  
  
class ApiClient {  
  private async request(endpoint: string, options: RequestInit = {}) {  
    const token = localStorage.getItem('auth-token');  
    const headers = {  
      'Content-Type': 'application/json',  
      ...options.headers  
    };  
    if (token) {  
      headers['Authorization'] = 'Bearer ' + token;  
    }  
    const response = await fetch^(BACKEND_URL + endpoint, {  
      ...options,  
      headers  
    });  
    if (!response.ok) {  
      throw new Error('HTTP error! status: ' + response.status);  
    }  
    return response.json();  
  }  
  
  async getTasks(userId: string): Promise<Task[]> {  
    return this.request('/api/' + userId + '/tasks');  
  }  
  
  async createTask(  
    userId: string,  
    taskData: Omit<Task, 'id' | 'user_id' | 'created_at' | 'updated_at'>  
  ): Promise<Task> {  
    return this.request('/api/' + userId + '/tasks', {  
      method: 'POST',  
      body: JSON.stringify(taskData)  
    });  
  }  
  
  async getTask(userId: string, taskId: number): Promise<Task> {  
    return this.request('/api/' + userId + '/tasks/' + taskId);  
  }  
  
  async updateTask(userId: string, taskId: number, taskData: Partial<Task>): Promise<Task> {  
    return this.request('/api/' + userId + '/tasks/' + taskId, {  
      method: 'PUT',  
      body: JSON.stringify(taskData)  
    });  
  }  
  
  async deleteTask(userId: string, taskId: number): Promise<void> {  
    await this.request('/api/' + userId + '/tasks/' + taskId, {  
      method: 'DELETE'  
    });  
  }  
  
  async toggleTaskCompletion(userId: string, taskId: number): Promise<Task> {  
    return this.request('/api/' + userId + '/tasks/' + taskId + '/complete', {  
      method: 'PATCH'  
    });  
  }  
}  
  
export const api = new ApiClient();  
export type { Task }; 
