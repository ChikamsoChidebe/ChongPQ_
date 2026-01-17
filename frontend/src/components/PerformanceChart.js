import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const PerformanceChart = ({ data }) => {
  const maxScore = Math.max(...data.map(d => d.score));
  
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>Performance Trend</Typography>
        <Box sx={{ display: 'flex', alignItems: 'end', height: 200, gap: 1 }}>
          {data.map((quiz, index) => (
            <Box
              key={index}
              sx={{
                width: 20,
                height: `${(quiz.score / maxScore) * 180}px`,
                bgcolor: quiz.score >= 70 ? 'success.main' : 'warning.main',
                borderRadius: 1
              }}
              title={`Quiz ${index + 1}: ${quiz.score}%`}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default PerformanceChart;