import React, { use } from 'react';
import AvailablePlayer from './AvailablePlayer';


const AvailablePayers = ({ playersPromise }) => {
    const players = use(playersPromise)
    console.log(players);
    return (
        <div className='w-11/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>

            {
                players.map(player => <AvailablePlayer player={player} ></AvailablePlayer>)
            }

        </div>
    );
};

export default AvailablePayers;