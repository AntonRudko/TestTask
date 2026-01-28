import { randomUUID } from 'crypto';

let userCounter = 1;

const usersBySocketId = {};

export const createUser = (socketId, existingUser) => {
	const id = existingUser?.id || randomUUID();
	const name = existingUser?.name || `Steve#${userCounter++}`;

	usersBySocketId[socketId] = {
		id,
		name,
	};

	return usersBySocketId[socketId];
};

export const getUserBySocketId = socketId => {
	return usersBySocketId[socketId];
};

export const removeUser = socketId => {
	delete usersBySocketId[socketId];
};
