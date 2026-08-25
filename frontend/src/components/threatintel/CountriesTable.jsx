import React, { useEffect, useState } from "react";
import { getThreatIntel } from "../../services/api";

export default function CountriesTable() {

    const [countries, setCountries] = useState([]);

    useEffect(() => {

        loadCountries();

    }, []);

    async function loadCountries() {

        try {

            const data = await getThreatIntel();

            setCountries(data.countries_table || []);

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <div className="threat-card">

            <h2>Top Countries</h2>

            <table className="threat-table">

                <thead>

                    <tr>

                        <th>Country</th>

                        <th>Threats</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        countries.map((country, index) => (

                            <tr key={index}>

                                <td>{country.country}</td>

                                <td>{country.count}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}