function EmployeeListItem(props) {
    return (
        <div className="employeeListItem">
            <div className="avatar"></div>
            <div className="employeeInfo">
                <p className="employeeName">{props.name}</p>
                <p className="employeeTitle">{props.title}</p>
            </div>
        </div>
    )
}
export default EmployeeListItem