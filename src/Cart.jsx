import { useState, useEffect } from 'react';
import './cart.css'

const Cart = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => {
        console.log(res);
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setPosts(data);
      });
  }, []);

  return (
       <ul>
        <div className='cart'>
          {posts.map((post) => 
            <li key={post.id} className='cart-item'>
              {post.id}  <br />
              {post.title}  <br />
              {post.body} <br />
            </li>     
      )}
        </div>
        
      </ul> 
  );
};
export default Cart;