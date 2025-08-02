import * as React from 'react';
import axios from "axios";
import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";

export default function countryTable(){


    const [countries, setCountries] = useState([])
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState([])
    
    const getContries = async () => {
        try{
          const response = await axios.get('https://restcountries.com/v3.1/all')
          setCountries(response.data)
          setFilter(response.data)
        }
        catch(error){
          console.log(error)
        }
    };
    
    const columns = [
        {
            name: "Country name",
            selector: (row) => row.name.common,
            sortable: true,
        },
        {
            name: "Country native name",
            selector: (row) => row.translations ? Object.values(row.translations)[0].common : '',
        },
        {
            name: "Country Capital",
            selector: (row) => row.capital ? row.capital[0] : 'N/A',
        },
        {
            name: "Country Flag",
            selector: (row) => <img src={row.flags.svg} width={50} height={30} alt={`Flag of ${row.name.common}`} />,
        },        
        {
            name: "Action",
            cell: (row) => <button className='bg-green-500 px-4 py-1' onClick={() => alert("Area : "+row.area + " Square km")}>Edit</button>
        },

    ];
    
    useEffect(() => {
        getContries();
    }, []); 

    useEffect(() => {
        const result = countries.filter(country => {
            return country.name.toLowerCase().match(search.toLowerCase());
        })
        setFilter(result)
    }, [search])


    return(
        <div>   
            <DataTable 
                title = "Country name"
                columns={columns} 
                data={countries} 
                pagination
                fixedHeader
                fixedHeaderScrollHeight='70vh'
                selectableRows
                selectableRowsHighlight
                highlightOnHover
                actions={<button>Export</button>}
                subHeader
                subHeaderComponent = {<input type='text' placeholder='Search record' value={search} onChange={(e) => setSearch(e.target.value)} className='border-2 rounded-sm'/>}
            />
        </div>
    )
}