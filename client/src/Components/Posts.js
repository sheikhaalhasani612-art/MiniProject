import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, likePost, deletePost } from '../features/postSlice';
import { Table, Button } from 'reactstrap';
import { FaThumbsUp, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import moment from 'moment';

const Posts = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.posts);
  const { user } = useSelector(state => state.users);

  useEffect(() => {
    dispatch(fetchPosts({}));
  }, [dispatch]);

  const handleLike = (id) => dispatch(likePost(id));
  const handleDelete = (id) => {
    if (window.confirm('Delete this post?')) {
      dispatch(deletePost(id));
    }
  };

  if (loading) return <p>Loading posts...</p>;

  return (
    <Table striped>
      <tbody>
        {items.map((post) => (
          <tr key={post._id}>
            <td>
              <strong>{post.author?.name}</strong>
              <span className="postTime">{moment(post.createdAt).fromNow()}</span>
              <h5>{post.title}</h5>
              <p>{post.description}</p>
              <div>
                <span className={`badge ${post.type}`}>{post.type === 'job' ? '💼 Job' : '🧠 Skill'}</span>
                <span>{post.category}</span>
                <span>{post.locationType}</span>
                {post.urgent && <span className="urgent">⚡ Urgent</span>}
              </div>
              <Button size="sm" color="light" onClick={() => handleLike(post._id)}>
                <FaThumbsUp /> {post.likes}
              </Button>
              <Button size="sm" color="primary" tag={Link} to={`/post/${post._id}`}>
                View Details
              </Button>
              {user && user.id === post.author?._id && (
                <Button size="sm" color="danger" className="ms-2" onClick={() => handleDelete(post._id)}>
                  <FaTrash />
                </Button>
              )}
            </td>
          </tr>
        ))}
        {items.length === 0 && <tr><td className="text-center">No posts yet. Create the first post!</td></tr>}
      </tbody>
    </Table>
  );
};

export default Posts;