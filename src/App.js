import React from "react";
const data = [
    {
      "albumId": 1, "id": 1,
      "title": "accusamus beatae ad facilis cum similique qui sunt",
      "url": "https://picsum.photos/seed/1/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/1/150/150"
    },
    {
      "albumId": 1, "id": 2,
      "title": "reprehenderit est deserunt velit ipsam",
      "url": "https://picsum.photos/seed/2/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/2/150/150"
    },
    {
      "albumId": 1, "id": 3,
      "title": "officia porro iure quia iusto qui ipsa ut modi",
      "url": "https://picsum.photos/seed/3/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/3/150/150"
    },
    {
      "albumId": 1, "id": 4,
      "title": "culpa odio esse rerum omnis laboriosam voluptate repudiandae",
      "url": "https://picsum.photos/seed/4/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/4/150/150"
    },
    {
      "albumId": 1, "id": 5,
      "title": "natus nisi omnis corporis facere molestiae rerum in",
      "url": "https://picsum.photos/seed/5/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/5/150/150"
    },
    {
      "albumId": 1, "id": 6,
      "title": "accusamus ea aliquid et amet sequi nemo",
      "url": "https://picsum.photos/seed/6/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/6/150/150"
    },
    {
      "albumId": 1, "id": 7,
      "title": "officia delectus consequatur vero aut veniam explicabo molestias",
      "url": "https://picsum.photos/seed/7/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/7/150/150"
    },
    {
      "albumId": 1, "id": 8,
      "title": "aut porro officiis laborum odit ea laudantium corporis",
      "url": "https://picsum.photos/seed/8/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/8/150/150"
    },
    {
      "albumId": 1, "id": 9,
      "title": "qui eius qui autem sed",
      "url": "https://picsum.photos/seed/9/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/9/150/150"
    },
    {
      "albumId": 1, "id": 10,
      "title": "beatae et provident et ut vel",
      "url": "https://picsum.photos/seed/10/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/10/150/150"
    },
    {
      "albumId": 1, "id": 11,
      "title": "nihil at amet non hic quia qui",
      "url": "https://picsum.photos/seed/11/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/11/150/150"
    },
    {
      "albumId": 1, "id": 12,
      "title": "mollitia soluta ut rerum eos aliquam consequatur perspiciatis maiores",
      "url": "https://picsum.photos/seed/12/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/12/150/150"
    },
    {
      "albumId": 1, "id": 13,
      "title": "repudiandae iusto deleniti rerum",
      "url": "https://picsum.photos/seed/13/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/13/150/150"
    },
    {
      "albumId": 1, "id": 14,
      "title": "est necessitatibus architecto ut laborum",
      "url": "https://picsum.photos/seed/14/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/14/150/150"
    },
    {
      "albumId": 1, "id": 15,
      "title": "harum dicta similique quis dolore earum ex qui",
      "url": "https://picsum.photos/seed/15/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/15/150/150"
    },
    {
      "albumId": 1, "id": 16,
      "title": "iusto sunt nobis quasi veritatis quas expedita voluptatum deserunt",
      "url": "https://picsum.photos/seed/16/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/16/150/150"
    },
    {
      "albumId": 1, "id": 17,
      "title": "natus doloribus necessitatibus ipsa",
      "url": "https://picsum.photos/seed/17/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/17/150/150"
    },
    {
      "albumId": 1, "id": 18,
      "title": "laboriosam odit nam necessitatibus et illum dolores reiciendis",
      "url": "https://picsum.photos/seed/18/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/18/150/150"
    },
    {
      "albumId": 1, "id": 19,
      "title": "perferendis nesciunt eveniet et optio a",
      "url": "https://picsum.photos/seed/19/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/19/150/150"
    },
    {
      "albumId": 1, "id": 20,
      "title": "assumenda voluptatem laboriosam enim consequatur veniam placeat reiciendis error",
      "url": "https://picsum.photos/seed/20/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/20/150/150"
    },
    {
      "albumId": 1, "id": 21,
      "title": "ad et natus qui",
      "url": "https://picsum.photos/seed/21/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/21/150/150"
    },
    {
      "albumId": 1, "id": 22,
      "title": "et ea illo et sit voluptas animi blanditiis porro",
      "url": "https://picsum.photos/seed/22/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/22/150/150"
    },
    {
      "albumId": 1, "id": 23,
      "title": "harum velit vero totam",
      "url": "https://picsum.photos/seed/23/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/23/150/150"
    },
    {
      "albumId": 1, "id": 24,
      "title": "beatae officiis ut aut",
      "url": "https://picsum.photos/seed/24/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/24/150/150"
    },
    {
      "albumId": 1, "id": 25,
      "title": "facere non quis fuga fugit vitae",
      "url": "https://picsum.photos/seed/25/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/25/150/150"
    },
    {
      "albumId": 1, "id": 26,
      "title": "asperiores nobis voluptate qui",
      "url": "https://picsum.photos/seed/26/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/26/150/150"
    },
    {
      "albumId": 1, "id": 27,
      "title": "sit asperiores est quos quis nisi veniam error",
      "url": "https://picsum.photos/seed/27/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/27/150/150"
    },
    {
      "albumId": 1, "id": 28,
      "title": "non neque eligendi molestiae repudiandae illum voluptatem qui aut",
      "url": "https://picsum.photos/seed/28/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/28/150/150"
    },
    {
      "albumId": 1, "id": 29,
      "title": "aut ipsam quos ab placeat omnis",
      "url": "https://picsum.photos/seed/29/600/400",
      "thumbnailUrl": "https://picsum.photos/seed/29/150/150"
    }
  ];

function App(){
   return(
    <section className="">
        {
            data.map((eachobj)=>{
               const {id,thumbnailUrl,title,url}=eachobj;

                return(
                    <Profile key={id}
                    id={id}
                    thumbnailUrl={thumbnailUrl}
                    title={title}
                    url={url}   
                    />
                )
            })
        }
    </section>
   ); 
}

const Profile = (props)=>{
    const {thumbnailUrl,title,url}=props;
    return(
        <section className="profile-card">
         <img src={thumbnailUrl} alt="some thing"></img>
        <h1>{title}</h1>
        <a href={url} className="button">Details</a>
    </section>
    )
}

export default App;