import * as React from 'react';
import { data } from './data.js';
import { useState } from 'react';

export default function countryData(){
   
    const [search, setSearch] = useState('')

    return(
        <div className='h-[92vh] w-full bg-gray-200 px-2'>   

            <input 
                type="text"
                onChange={(e)=> setSearch(e.target.value)}
                placeholder="Search record by name...."
                className="border-2 border-gray-400 h-[1.6rem] px-1 capitalize text-[.8rem] outline-none" 
            />

            <div className='flex flex-wrap items-center justify-around mt-2 gap-2'>


                {
                    data.filter((item) => {
                        return search.toLowerCase() === '' ? item : item.name.common.toLowerCase().includes(search);

                        }).map((item) => (
                                <div key={item.cca2} className='flex flex-col justify-between h-fit w-[12rem] border-gray-600 border-1 rounded-xl p-1'>
                                <img src={item.flags.svg} alt={`Flag of ${item.name.common}`} className='h-[4rem] w-full rounded-xl'/>
                                <div className='mt-1'>
                                    <h3 className='text-[.9rem]'>Name : {item.name.common}</h3>
                                    <h3 className='text-[.8rem]'>Native name : {item.translations ? Object.values(item.translations)[0].common : ''}</h3>
                                    <h3 className='text-[.8rem]'>Capital : {item.capital ? item.capital[0] : 'N/A'}</h3>
                                    <h3 className='text-[.8rem]'>Area : {item.area} Square km</h3>
                                </div>            
                            </div>
                        ))
                }
            
            </div>
        </div>
    )
}