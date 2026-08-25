import { ChevronLeft, ChevronRight } from "lucide-react";

export default function AlertPagination({

    currentPage,

    totalPages,

    onPageChange

}) {

    if (totalPages <= 1) return null;

    return (

        <div className="alert-pagination">

            <button

                className="page-btn"

                disabled={currentPage === 1}

                onClick={() =>
                    onPageChange(currentPage - 1)
                }

            >

                <ChevronLeft size={18} />

                Previous

            </button>

            <div className="page-numbers">

                {Array.from(

                    { length: totalPages },

                    (_, i) => (

                        <button

                            key={i}

                            className={`page-number ${
                                currentPage === i + 1
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>
                                onPageChange(i + 1)
                            }

                        >

                            {i + 1}

                        </button>

                    )

                )}

            </div>

            <button

                className="page-btn"

                disabled={currentPage === totalPages}

                onClick={() =>
                    onPageChange(currentPage + 1)
                }

            >

                Next

                <ChevronRight size={18} />

            </button>

        </div>

    );

}