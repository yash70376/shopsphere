import "./Pagination.css";

function Pagination({
    currentPage,
    totalPages,
    onPageChange
}) {
    if (totalPages <= 1) {
        return null;
    }

    const pageNumbers = [];

    for (let page = 1; page <= totalPages; page++) {
        pageNumbers.push(page);
    }

    return (
        <div className="pagination">

            <button
                onClick={function() {
                    onPageChange(currentPage - 1);
                }}
                disabled={currentPage === 1}
            >
                Previous
            </button>

            {pageNumbers.map(function(page) {
                return (
                    <button
                        key={page}
                        className={currentPage === page ? "active" : ""}
                        onClick={function() {
                            onPageChange(page);
                        }}
                    >
                        {page}
                    </button>
                );
            })}

            <button
                onClick={function() {
                    onPageChange(currentPage + 1);
                }}
                disabled={currentPage === totalPages}
            >
                Next
            </button>

        </div>
    );
}

export default Pagination;