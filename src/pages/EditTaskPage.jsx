import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  Heading,
  useToast,
  VStack,
  Spinner,
  Flex,
} from '@chakra-ui/react';

const EditTaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [task, setTask] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:8000/tasks/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTask(response.data);
        setTitle(response.data.title);
        setDescription(response.data.description);
        setStatus(response.data.status);
        setPriority(response.data.priority);
      } catch (error) {
        toast({
          title: 'Error fetching task.',
          description: error.response?.data?.detail || 'Could not load task.',
          status: 'error',
          duration: 5000,
          isClosable: true,
        });
        navigate('/tasks');
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id, navigate, toast]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:8000/tasks/${id}`,
        {
          title,
          description,
          status,
          priority,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast({
        title: 'Task updated.',
        description: 'The task has been successfully updated.',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
      navigate('/tasks');
    } catch (error) {
      toast({
        title: 'Error updating task.',
        description: error.response?.data?.detail || 'Could not update task.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Flex justify="center" align="center" height="100vh">
        <Spinner size="xl" />
      </Flex>
    );
  }

  if (!task) {
    return (
      <Flex justify="center" align="center" height="100vh">
        <Heading>Task not found</Heading>
      </Flex>
    );
  }

  return (
    <Box p={8} maxWidth="600px" mx="auto">
      <Heading as="h2" size="xl" mb={6} textAlign="center">
        Edit Task
      </Heading>
      <Box as="form" onSubmit={handleSubmit} p={6} borderWidth="1px" borderRadius="lg" boxShadow="lg">
        <VStack spacing={4}>
          <FormControl id="title" isRequired>
            <FormLabel>Title</FormLabel>
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task Title"
            />
          </FormControl>

          <FormControl id="description">
            <FormLabel>Description</FormLabel>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Task Description"
            />
          </FormControl>

          <FormControl id="status" isRequired>
            <FormLabel>Status</FormLabel>
            <Select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </Select>
          </FormControl>

          <FormControl id="priority" isRequired>
            <FormLabel>Priority</FormLabel>
            <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </Select>
          </FormControl>

          <Button type="submit" colorScheme="blue" size="lg" width="full" isLoading={submitting}>
            Update Task
          </Button>
          <Button onClick={() => navigate('/tasks')} variant="outline" size="lg" width="full">
            Cancel
          </Button>
        </VStack>
      </Box>
    </Box>
  );
};

export default EditTaskPage;
