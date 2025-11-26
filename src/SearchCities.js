import React, { useState, useEffect, useRef } from 'react';

import { useAQIAPIs } from './useAQIAPIs';

import { TOKEN, SEARCH_CITIES_BASE_URL } from './AQIConst';

import CityAQIList from './CityAQIList';

const SearchCities = () => {
    const [url, setUrl] = useState('');
    const [cities , loading, initial, error] = useAQIAPIs(url);
    const [searchText, setSearchText] = useState('');
    const searchInput = useRef(null);

    useEffect(() => {
        searchInput.current.focus();
    }, []);
    
    const searchCityName = (event) => {
        event.preventDefault();
        setUrl(`${SEARCH_CITIES_BASE_URL}?token=${TOKEN}&keyword=${searchText}`);
    }

    const handleSearchTextChange = (event) => {
        setSearchText(event.target.value);
    }
    return(
        <div>
                { error }
                <div className="searchCard" style={{marginBottom: 18}}>
                    <form onSubmit={ e => searchCityName(e)}>
                        <label>
                            <input 
                                className="searchInput"
                                type="text" 
                                ref={ searchInput }
                                value={ searchText } 
                                placeholder="Search a city, e.g. London or New Delhi"
                                onChange={ e => handleSearchTextChange(e) } />
                        </label>
                        <input className="primaryBtn" type="submit" value="Show AQI" />
                    </form>
                    <div style={{marginTop:12, fontSize:12, color:'rgba(255,255,255,0.6)'}}>Tip: click a city card to expand pollutant details</div>
                </div>
            {
                loading ?
                    (<span>loading...</span>)
                    :
                    !initial && (<CityAQIList data={ cities.data }/>)
            }
        </div>
    )
};

export default SearchCities;