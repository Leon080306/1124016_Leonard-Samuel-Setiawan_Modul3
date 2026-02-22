export type UserInfo = {
    id: string;
    name: string;
    role: string;
    email: string;
}

export type Post = {
    createdAt: string;
    deletedAt: string;
    id: string;
    updatedAt: string;
    content: string;
    status: string;
    title: string;
    user: {
        name: string;
    };
    userId: string;
}