import React, { useState } from 'react';

const UserCard = ({ user }) => {
const [isLiked, setIsLiked] = useState(false);
const [isFollowed, setIsFollowed] = useState(false);

return (
    <div className="user-card">
    <div className="user-info">
        <h3>{user.name}</h3>
        <p><strong>@{user.username}</strong></p>
        <p>📧 {user.email}</p>
    </div>
    <div className="actions">
        <button 
            className={isLiked ? 'btn-liked' : 'btn-like'} 
            onClick={() => setIsLiked(!isLiked)}
        >
            {isLiked ? '❤️ Liked' : '🤍 Like'}
        </button>
        <button 
            className={isFollowed ? 'btn-followed' : 'btn-follow'} 
            onClick={() => setIsFollowed(!isFollowed)}
        >
        {isFollowed ? 'Unfollow' : 'Follow'}
        </button>
    </div>
    </div>
);
};

export default UserCard;