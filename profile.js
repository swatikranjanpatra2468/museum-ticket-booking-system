useEffect(() => {
    fetch('/api/profile?userId=1')
      .then(res => res.json())
      .then(data => {
        setProfileData(data);
      });
  }, []);
  
  const handleCancelBooking = () => {
    fetch('/api/cancelBooking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookingId: profileData.upcomingBookings.id })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        window.location.reload(); // Refresh page
      });
      
  };
  