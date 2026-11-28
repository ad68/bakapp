const PdfViewer = ({ base64 }: any) => {
    return (
        <iframe
            src={`${base64}`}
            width="100%"
            height="450px"
        />
    );
};

export default PdfViewer;