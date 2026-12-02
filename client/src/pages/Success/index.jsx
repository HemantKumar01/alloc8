import { getName, getRollNumber } from "@/lib/auth_utility";
import Spinner from "@/components/spinner";
import Header from "@/components/Header";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Footer from "@/components/Footer";
import { CircleCheck } from "lucide-react";
import { createAllocationPdf, VERIFICATION_TEXT } from "@/lib/allocationPdf.mjs";
import { InteractionStatus } from "@azure/msal-browser";
import { useMsal } from "@azure/msal-react";

import studentsCsv from "../../../../alloc8.students.csv?raw";
import { createStudentLookup } from "@/lib/studentAllocations.mjs";

const findStudent = createStudentLookup(studentsCsv);

const SuccessPage = () => {
  const { instance, accounts, inProgress } = useMsal();
  const account = instance.getActiveAccount() ?? accounts[0];
  const idTokenClaims = {
    ...account?.idTokenClaims,
    email: account?.idTokenClaims?.email || account?.username,
  };
  const rollNumber = getRollNumber(idTokenClaims);
  const studData = findStudent(rollNumber);
  const loading = inProgress !== InteractionStatus.None;
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  useEffect(() => {
    if (!loading && !account) navigate("/", { replace: true });
  }, [loading, account, navigate]);

  const downloadPDF = async () => {
    setDownloading(true);
    setDownloadError("");
    try {
      // A failed logo request must not prevent downloading allocation details.
      const logo = await fetch("/gymkhana.jpg")
        .then((response) => response.ok ? response.arrayBuffer() : null)
        .then((buffer) => buffer ? new Uint8Array(buffer) : undefined)
        .catch(() => undefined);
      createAllocationPdf(studData, { logo }).save("room_allocation_details.pdf");
    } catch {
      setDownloadError("Could not download the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading || !account) return <Spinner loading={true} />;

  if (!studData?.room) {
    return (
      <div className="min-h-screen bg-[#f1f5f9]">
        <Header name={studData?.name || getName(idTokenClaims)} />
        <main role="status" className="p-10 max-w-[700px] m-auto bg-white mt-10 shadow-md rounded-lg">
          <h1 className="text-xl font-semibold mb-3">Room allocation unavailable</h1>
          <p>No room allocation was found for {rollNumber || "this account"}. Please contact the hostel office for assistance.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-[#f1f5f9] h-full w-full">
      <Header name={studData.name || getName(idTokenClaims)}></Header>
      <Spinner loading={loading}></Spinner>

      <div
        className="p-10 max-w-[700px] m-auto bg-white mt-10 shadow-md rounded-lg"
      >
        <div
          className=""
          style={{
            fontFamily: "Poppins, Arial, sans-serif",
            margin: "10px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img
            src={"/gymkhana.jpg"}
            alt="Gymkhana"
            style={{ width: "100px", height: "auto", marginRight: "10px" }}
          />
          <h1
            className="mb-0 text-xl"
            style={{
              fontFamily: "Poppins, Arial, sans-serif",
              // marginBottom: "10px",
              flexGrow: 1,
              textAlign: "center",
            }}
          >
            {"Students' Gymkhana, IIT Patna"}
          </h1>
          <img
            src={"/gymkhana.jpg"}
            alt="Gymkhana"
            style={{ width: "100px", height: "auto", marginRight: "10px" }}
          />
        </div>
        <hr />
        <div
          className="mt-6 flex items-center justify-center gap-2 rounded-md px-4 py-3 text-center text-sm font-semibold tracking-wide"
          style={{ backgroundColor: "#EFB23C", color: "#422A0B" }}
        >
          <CircleCheck aria-hidden="true" className="h-5 w-5 shrink-0" color="#15803D" strokeWidth={2.5} />
          {VERIFICATION_TEXT}
        </div>
        <div className="pt-10">
          <p>Congratulations ,</p>
          <div>
            Your room has been booked successfully. The details of the booked
            room are as follows -
            <div className="p-5 text-xl font-mono border-2 my-5 capitalize">
              <div>
                <b>Name: </b> {studData.name}
              </div>
              <div>
                <b>Roll No.: </b> {studData.rollnum.toUpperCase()}
              </div>
              <div>
                <b>Hostel: </b> {studData?.room?.split("-")[0] || studData?.hostel}
              </div>
              <div>
                <b>Room No.: </b> {studData?.roomNum}
              </div>
              <div>
                <b>Occupancy: </b> {studData?.occupancy}
              </div>
              <div>
                <b>PDF Generated at: </b>
                {new Date().toString()}
              </div>
              <div>
                <b>Roommates: </b>{" "}
                {studData?.roommates?.map((roommate) => {
                  return (
                    <div key={roommate.rollnum} className="px-10">
                      {roommate.rollnum} - {roommate.name}
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          <div>Regards</div>
          <div>IIT Patna</div>
        </div>
      </div>
      {downloadError && <p role="alert" className="mt-4 text-center text-red-700">{downloadError}</p>}
      <div className="flex justify-center mt-5">
        <button
          onClick={downloadPDF}
          disabled={downloading}
          className="px-4 py-2 bg-blue-500 text-white rounded mb-[7em] disabled:opacity-60"
        >
          {downloading ? "Generating PDF…" : "Download PDF"}
        </button>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default SuccessPage;
/* vi: set et sw=2: */
