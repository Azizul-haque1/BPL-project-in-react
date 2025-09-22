import React from 'react';
import personIcon from '../../assets/person-icon.png'
import flagIcon from '../../assets/flag-icon.png'

// {
//     "player_id": 201,
//         "name": "Mahmudullah Riyad",
//             "team": "Minister Group Dhaka",
//                 "nationality": "Bangladesh",
//                     "role": "All-rounder",
//                         "batting_style": "Right-hand bat",
//                             "bowling_style": "Right-arm offbreak",
//                                 "image_url": "https://i.ibb.co.com/21VfJCvV/Gemini-Generated-Image-9mbbvh9mbbvh9mbb.png",
//                                     "stats": {
//         "matches": 14,
//             "runs_scored": 285,
//                 "wickets_taken": 8,
//                     "highest_score": 67,
//                         "best_bowling": "2/18",
//                             "strike_rate": 130.5,
//                                 "economy_rate": 7.5
//     }
// }


const AvailablePlayer = ({ player }) => {
    return (
        <div class="card bg-base-100 shadow-sm p-3">
            <figure className=''>
                <img className=' object-fit w-full h-[300px]   ' src="https://i.ibb.co.com/21VfJCvV/Gemini-Generated-Image-9mbbvh9mbbvh9mbb.png" alt="" />
            </figure>

            <div class="">
                <h2 class="card-title mt-4"><img className='w-[20px] h-[20px] ' src={personIcon} alt="" />{player.name}</h2>
                <div className="flex my-4 justify-between border-b-1 border-gray-200 pb-2">
                    <div className="flex items-center gap-2">
                        <img src={flagIcon} alt="" />
                        <span>{player.nationality}</span>
                    </div>
                    <div className="">
                        <button className='btn'>{player.role}</button>
                    </div>

                </div>

                <div className="flex justify-between">
                    <p className='font-bold'>Rating</p>
                    <span>5</span>
                </div>
                <div className="flex justify-between">
                    <p className='font-bold'>{player.batting_style}</p>
                    <span>{player.bowling_style}</span>
                </div>

                <div className="flex my-4 justify-between">

                    <p>Price: $ <span>{player.price_usd} </span></p>
                    <button className='btn bg-white'>Choose Player</button>

                </div>

            </div>
        </div>
    );
};

export default AvailablePlayer;