const TimelinePage = () => {
  return (
    <div className="w-full px-2 py-2">
      <iframe
        src="./timeline.html?v=2"
        title="门店全天时间轴"
        style={{
          width: '100%',
          height: 'calc(100vh - 180px)',
          minHeight: '600px',
          border: 'none',
          borderRadius: '12px',
        }}
      />
    </div>
  );
};

export default TimelinePage;
