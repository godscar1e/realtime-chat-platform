'use client'

import { io, Socket } from 'socket.io-client'

let socket: Socket | null = null

export const getSocket = (): Socket => {
	if (!socket) {
		socket = io('http://localhost:4200', {
			withCredentials: true,
			autoConnect: false
			// transports: ['websocket']
		})
	}

	socket.on('connect_error', err => {
		console.error('Connection error:', err)
	})
	return socket
}
