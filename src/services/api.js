import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User Management
export const userAPI = {
  signUp: (name, email, password) => 
    api.post('/sign-up', null, { params: { name, email, password } }),
  
  signIn: (email, password) => 
    api.get('/sign-in', { params: { email, password } }),
  
  getUserData: (userId) => 
    api.get('/get-user_data', { params: { user_id: userId } }),
  
  deleteUser: (userId) => 
    api.delete('/delete-user', { params: { user_id: userId } }),
};

// Posts
export const postsAPI = {
  createPost: (userId, content) => 
    api.post('/create-post', null, { params: { user_id: userId, content } }),
  
  deletePost: (postId) => 
    api.delete('/delete-post', { params: { post_id: postId } }),
  
  getAllPosts: () => 
    api.get('/get-all-posts'),
  
  getUserPosts: (userId) => 
    api.get('/get-user-posts', { params: { user_id: userId } }),
  
  getUserSharedPosts: (userId) => 
    api.get('/get-user-shared-posts', { params: { user_id: userId } }),
  
  sharePost: (userId, postId) => 
    api.post('/share-post', null, { params: { user_id: userId, post_id: postId } }),
  
  deletePostShare: (userId, postId) => 
    api.delete('/delete-post-share', { params: { user_id: userId, post_id: postId } }),
  
  likePost: (userId, postId) => 
    api.post('/like-post', null, { params: { user_id: userId, post_id: postId } }),
  
  deletePostLike: (userId, postId) => 
    api.delete('/delete-post-like', { params: { user_id: userId, post_id: postId } }),
};

// Comments
export const commentsAPI = {
  createComment: (userId, postId, content) => 
    api.post('/create-comment', null, { params: { user_id: userId, post_id: postId, content } }),
  
  deleteComment: (commentId, userId, postId) => 
    api.delete('/delete-comment', { params: { comment_id: commentId, user_id: userId, post_id: postId } }),
  
  getPostComments: (postId) => 
    api.get('/get-post-comments', { params: { post_id: postId } }),
  
  likeComment: (userId, commentId, commentUserId, postId) => 
    api.post('/like-comment', null, { params: { user_id: userId, comment_id: commentId, comment_user_id: commentUserId, post_id: postId } }),
  
  deleteCommentLike: (userId, commentId, commentUserId, postId) => 
    api.delete('/delete-comment-like', { params: { user_id: userId, comment_id: commentId, comment_user_id: commentUserId, post_id: postId } }),
};

// Friends
export const friendsAPI = {
  sendFriendRequest: (senderId, receiverId) => 
    api.post('/send-friend-request', null, { params: { sender_id: senderId, receiver_id: receiverId } }),
  
  addFriend: (senderId, receiverId) => 
    api.post('/add-friend', null, { params: { sender_id: senderId, receiver_id: receiverId } }),
  
  deleteFriend: (senderId, receiverId) => 
    api.delete('/delete-friend', { params: { sender_id: senderId, receiver_id: receiverId } }),
  
  showFriends: (userId) => 
    api.get('/show-friends', { params: { user_id: userId } }),
};

// Followers
export const followersAPI = {
  follow: (senderId, receiverId) => 
    api.post('/follow', null, { params: { sender_id: senderId, receiver_id: receiverId } }),
  
  unfollow: (senderId, receiverId) => 
    api.delete('/unfollow', { params: { sender_id: senderId, receiver_id: receiverId } }),
  
  getFollowers: (userId) => 
    api.get('/get-followers', { params: { user_id: userId } }),
  
  getFollowings: (userId) => 
    api.get('/get-followings', { params: { user_id: userId } }),
};

// Notifications
export const notificationsAPI = {
  sendNotification: (receiverId, content, friendRequestId = -1) => 
    api.post('/send-notification', null, { params: { receiver_id: receiverId, content, friend_request_id: friendRequestId } }),
  
  deleteNotification: (notificationId) => 
    api.delete('/delete-notification', { params: { notification_id: notificationId } }),
  
  markAsRead: (notificationId) => 
    api.post('/mark-notification-as-read', null, { params: { notification_id: notificationId } }),
  
  getNotifications: (userId) => 
    api.get('/get-notifications', { params: { user_id: userId } }),
};

// AI Chat
export const aiChatAPI = {
  sendPrompt: (userId, content) => 
    api.post('/send-prompt', null, { params: { user_id: userId, content } }),
  
  deleteMessage: (userId, messageId) => 
    api.delete('/delete-message', { params: { user_id: userId, message_id: messageId } }),
};

export default api;
