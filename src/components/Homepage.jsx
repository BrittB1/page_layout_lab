import Header from "./Header.jsx"
import SearchBar from "./SearchBar.jsx"
import EmployeeList from "./EmployeeList.jsx"

function Homepage() {
    return (
        <div id="homepage">
            <Header title="Employee Directory"/>
            <SearchBar/>
            <EmployeeList/>
        </div>
    )
}
export default Homepage