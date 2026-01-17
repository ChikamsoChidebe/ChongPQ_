import React, { useState, useEffect } from 'react';
import { Container, Grid, Card, CardContent, Typography } from '@mui/material';
import PerformanceChart from '../components/PerformanceChart';
import axios from 'axios';

const Analytics = () => {
  const [quizHistory, setQuizHistory] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/quiz/history');
      const quizzes = response.data;
      
      setQuizHistory(quizzes.map(quiz => ({
        score: Math.round((quiz.score / quiz.totalQuestions) * 100),
        topic: quiz.topic,
        date: new Date(quiz.createdAt).toLocaleDateString()
      })));

      // Calculate stats
      const totalQuizzes = quizzes.length;
      const avgScore = quizzes.reduce((sum, quiz) => 
        sum + (quiz.score / quiz.totalQuestions) * 100, 0) / totalQuizzes;
      
      const topicPerformance = quizzes.reduce((acc, quiz) => {
        const topic = quiz.topic;
        const score = (quiz.score / quiz.totalQuestions) * 100;
        
        if (!acc[topic]) acc[topic] = { total: 0, count: 0 };
        acc[topic].total += score;
        acc[topic].count += 1;
        
        return acc;
      }, {});

      const strongTopics = Object.entries(topicPerformance)
        .filter(([_, data]) => data.total / data.count >= 70)
        .map(([topic]) => topic);

      const weakTopics = Object.entries(topicPerformance)
        .filter(([_, data]) => data.total / data.count < 60)
        .map(([topic]) => topic);

      setStats({
        totalQuizzes,
        averageScore: Math.round(avgScore),
        strongTopics,
        weakTopics
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Performance Analytics</Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total Quizzes</Typography>
              <Typography variant="h3">{stats.totalQuizzes || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Average Score</Typography>
              <Typography variant="h3">{stats.averageScore || 0}%</Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Strong Topics</Typography>
              <Typography variant="h3">{stats.strongTopics?.length || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Weak Areas</Typography>
              <Typography variant="h3">{stats.weakTopics?.length || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12}>
          <PerformanceChart data={quizHistory} />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Strong Topics</Typography>
              {stats.strongTopics?.map((topic, index) => (
                <Typography key={index} color="success.main">• {topic}</Typography>
              ))}
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Areas for Improvement</Typography>
              {stats.weakTopics?.map((topic, index) => (
                <Typography key={index} color="warning.main">• {topic}</Typography>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Analytics;