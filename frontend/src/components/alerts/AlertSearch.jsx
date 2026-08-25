import { Search } from "lucide-react";

export default function AlertSearch({

    value,

    onChange

}) {

    return (

        <div className="alert-search">

            <Search size={20} />

            <input

                type="text"

                placeholder="Search rule, agent, IP, location..."

                value={value}

                onChange={(e) =>
                    onChange(e.target.value)
                }

            />

        </div>

    );

}