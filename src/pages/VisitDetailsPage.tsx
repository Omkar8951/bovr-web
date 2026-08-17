import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
    getVisitDtls,
    getVisitDtlsByDate
} from "../service/visitService";
import type { VisitDtls } from "../types/VisitDtls";

function VisitorsDetailsPage() {
    const today = new Date().toISOString().split("T")[0];
    const [visit, setVisit] = useState<VisitDtls[]>([]);


    useEffect(() => {
        loadVisits();
    }, []);

    const loadVisits = async () => {
        try {
            const data = await getVisitDtls();
            setVisit(data);
        } catch (error) {
            console.error(error);
        }
    };


    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const request: VisitDtls = {
        startDate,
        endDate
    };
    const handleFetch = async () => {
        if (!startDate || !endDate) {
            toast.error("Please select Start Date and End Date");
            return
        }
        try {
            const data = await getVisitDtlsByDate(request);
            setVisit(data);
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <div className="wrapper">
            <div className="content-wrapper">
                <div className="content-header">
                    <h4>Visitors Details Summary</h4>
                </div>

                <div className="content">
                    <div className="container-fluid">
                        <div className="card">
                            <div className="card-header">
                                <strong>Summary</strong>
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-sm-4">
                                        <div className="form-group">
                                            <label>Start Date</label>
                                            <input id="startDate"
                                                className="form-control form-control-sm"
                                                type="date" name="startDate"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                max={today}
                                                required></input>
                                        </div>
                                    </div>

                                    <div className="col-sm-4">
                                        <div className="form-group">
                                            <label>End Date</label>
                                            <input id="endDate"
                                                className="form-control form-control-sm"
                                                type="date" name="endDate"
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                                max={today}
                                                required></input>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <label> &nbsp;</label>
                                        <h3>
                                            <button type="button" className="btn btn-sm btn-info"
                                                id="getReport"
                                                onClick={handleFetch}>
                                                <em className="fas fa-search"></em> Fetch
                                            </button>
                                        </h3>
                                    </div>

                                </div>

                                <div className="row">

                                    <div className="card">
                                        <div className="card-body">
                                            <div className="row">

                                                <table className="table table-head-fixed table-bordered table-striped text-capitalize">
                                                    <thead>
                                                        <tr>
                                                            <th>Visit Id</th>
                                                            <th>Visitor Id</th>
                                                            <th>URN</th>
                                                            <th>Mobile Number</th>
                                                            <th>Pan Card</th>
                                                            <th>Aadhar Card</th>
                                                            {/*  <th>Account Type</th>
                                                            <th>Latitude</th>
                                                            <th>Longitude</th>
                                                            <th>Remarks</th>
                                                            <th>Status</th>
                                                            <th>Created Date</th> */}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {visit.map((visit) => (
                                                            <tr key={visit.visit_id}>
                                                                <td>{visit.visit_id}</td>
                                                                <td>{visit.visitor_id}</td>
                                                                <td>{visit.urn}</td>
                                                                <td>{visit.mobile_number}</td>
                                                                <td>{visit.pan_card}</td>
                                                                <td>{visit.aadhaar_card}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>

                                            </div>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};
export default VisitorsDetailsPage;