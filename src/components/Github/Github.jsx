import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Github() {

    const { username } = useParams();

    const [data, setData] = useState({});

    useEffect(() => {

        fetch(`https://api.github.com/users/${username}`)
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                setData(data);
            });

    }, [username]);

    // return (
    //     <div className="text-center  text-gray-700 p-4 text-xl ">
    //         <h1>{data.login}</h1>
    //         <img className="rounded-full" src={data.avatar_url} width = "50" alt="" />
    //         <p>Followers: {data.followers}</p>
    //     </div>
    // );

    return (
        <div className="flex justify-center items-center gap-8 bg-gray-700 text-white p-8 rounded-lg m-6">
            <img src={data.avatar_url} alt={data.login} className="w-32 h-32 rounded-full border-4 border-white"/>
            <div>
                <h1 className="text-4xl font-bold mb-2"> {data.login} </h1>
                <p className="text-2xl"> Followers: <span className="font-semibold">{data.followers} </span></p>
            </div>
        </div>
    );
}

export default Github;