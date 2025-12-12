import React, { useState, useEffect } from 'react';
import './App.css';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch feedbacks on component mount
  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await fetch('/feedback');
      const data = await response.json();
      setFeedbacks(data);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFeedbackSubmit = async (feedbackData) => {
    try {
      const response = await fetch('/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(feedbackData),
      });

      if (response.ok) {
        const result = await response.json();
        // Refresh feedback list
        fetchFeedbacks();
        return { success: true, data: result };
      } else {
        const error = await response.json();
        return { success: false, error: error.error || 'Failed to submit feedback' };
      }
    } catch (error) {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Feedback Form</h1>
      </header>
      <main className="App-main">
        <FeedbackForm onSubmit={handleFeedbackSubmit} />
        <FeedbackList feedbacks={feedbacks} loading={loading} />
      </main>
    </div>
  );
}

export default App;

