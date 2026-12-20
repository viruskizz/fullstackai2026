// https://jsonplaceholder.typicode.com/posts/{post_id}
// https://jsonplaceholder.typicode.com/users/{user_id}
// แสดงผลข้อมูลแบบเต็มของ post ที่ 5
/**
ตัวอย่างแสดงผล post 5 แบบเต็ม
{
  "userId": 1,
  "id": 5,
  "title": "nesciunt quas odio",
  "body": "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque"
  user: {
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
  }
}
*/
const baseUrl = 'https://jsonplaceholder.typicode.com'
try {
    const postId = 5;
    const res = await fetch(`${baseUrl}/posts/${postId}`)
    const post =  await res.json();
    // const userId = post.userId;
    const {userId} = post
    const user = await fetch(`${baseUrl}/users/${userId}`).then(res => res.json());
    // const fullPost = Object.assign(post, { user: user })
    // const fullPost = Object.assign(post, { user })
    const fullPost = {
        ...post,
        user: {
            name: user.name,
            username: user.username,
            email: user.email,
        }
    }
    console.log(fullPost)
} catch (e) {
    console.log('Error', e)
}

async function getUser(id) {
    const res = await fetch(`${baseUrl}/users/${id}`)
    const user = await res.json()
    return user
}