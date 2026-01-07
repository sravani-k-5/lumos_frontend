function Comment({ comment, onReply }) {
  return (
    <div className="comment">
      <p>{comment.text}</p>
      <button onClick={() => onReply(comment._id)}>Reply</button>

      {comment.replies.map(reply => (
        <Comment
          key={reply._id}
          comment={reply}
          onReply={onReply}
        />
      ))}
    </div>
  );
}

export default Comment;
