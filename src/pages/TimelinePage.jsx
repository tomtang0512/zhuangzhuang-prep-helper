const TimelinePage = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <iframe
        src="./timeline.html"
        title="门店全天时间轴"
        style={{
          width: '100%',
          height: 'calc(100vh - 220px)',
          minHeight: '600px',
          border: 'none',
          borderRadius: '12px',
        }}
      />
    </div>
  );
};

export default TimelinePage;
