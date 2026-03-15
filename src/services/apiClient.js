export const apiClient = {
  async get(resourceLoader) {
    return resourceLoader();
  },
  async post(handler, payload) {
    return handler(payload);
  }
};
