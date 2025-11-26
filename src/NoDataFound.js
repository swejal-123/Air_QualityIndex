import React from 'react';

const NoDataFound = () => {
    return(
        <div className='no-data-found'>
            <div style={{fontWeight:700, fontSize:16}}>No data found</div>
            <div style={{fontSize:13, marginTop:6}}>Try searching for another city, or check your network</div>
        </div>
    )
};

export default NoDataFound;