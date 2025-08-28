// store/slices/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	token : localStorage.getItem('token'),
	user: '',
	user_id: localStorage.getItem('user_id'),
	email: '',
	chats: null
};

const AuthSlice = createSlice({
  name: 'Auth',
  initialState,
  reducers: {
		HandleToken: (state,action) => {
			const token = action.payload.token
			const user = action.payload.user
			console.log(token, user);
			localStorage.setItem("token", token )
			state.token = localStorage.getItem("token")
			localStorage.setItem("user_id", user.user_id )
			state.user_id = localStorage.getItem("user_id")
			state.user = user.username
			state.email = user.email
		},
		HandleLogoutInfo: (state,action) => {
			state.user = undefined
			state.user_id = undefined
			state.email = undefined
			localStorage.setItem("token" , false)
			// console.log(localStorage.getItem("isLoggedin"));
		},
		handleChats: (state,action) => {
			console.log(action.payload);
			state.chats = action.payload
			console.log(state.chats);
		},
		handleUsers: (state,action) => {
			console.log(action.payload);
			state.user = action.payload.username
			state.email = action.payload.email
		}
  },
});

// Export actions
export const { HandleToken, HandleLogoutInfo,handleChats,handleUsers} = AuthSlice.actions;

// Export reducer
export default AuthSlice.reducer;