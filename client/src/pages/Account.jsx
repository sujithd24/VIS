import { useState } from 'react';
import {
  Box,
  Card,
  Typography,
  Button,
  Input,
  FormControl,
  FormLabel,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  Divider,
} from '@mui/joy';
import { Edit, Save, Cancel } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { loginSuccess } from '../store/AuthSlice';

const Account = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const handleSave = () => {
    // In production, this would update the user profile via API
    dispatch(
      loginSuccess({
        ...user,
        name: profileData.name,
        email: profileData.email,
      })
    );
    setIsEditing(false);
  };

  const handleCancel = () => {
    setProfileData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
    });
    setIsEditing(false);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1000, mx: 'auto' }}>
      <Typography level="h1" sx={{ mb: 3 }}>
        My Account
      </Typography>

      <Tabs defaultValue={0}>
        <TabList>
          <Tab>Profile</Tab>
          <Tab>Addresses</Tab>
          <Tab>Change Password</Tab>
        </TabList>

        <TabPanel value={0}>
          <Card sx={{ p: 3 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
              }}
            >
              <Typography level="h3">Personal Information</Typography>
              {!isEditing ? (
                <Button
                  variant="outlined"
                  startDecorator={<Edit />}
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </Button>
              ) : (
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="outlined"
                    color="danger"
                    startDecorator={<Cancel />}
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="solid"
                    startDecorator={<Save />}
                    onClick={handleSave}
                  >
                    Save
                  </Button>
                </Box>
              )}
            </Box>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControl>
                <FormLabel>Full Name</FormLabel>
                <Input
                  value={profileData.name}
                  onChange={(e) =>
                    setProfileData({ ...profileData, name: e.target.value })
                  }
                  disabled={!isEditing}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  value={profileData.email}
                  onChange={(e) =>
                    setProfileData({ ...profileData, email: e.target.value })
                  }
                  disabled={!isEditing}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Phone</FormLabel>
                <Input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) =>
                    setProfileData({ ...profileData, phone: e.target.value })
                  }
                  disabled={!isEditing}
                />
              </FormControl>
            </Box>
          </Card>
        </TabPanel>

        <TabPanel value={1}>
          <Card sx={{ p: 3 }}>
            <Typography level="h3" sx={{ mb: 3 }}>
              Shipping Addresses
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControl>
                <FormLabel>Address</FormLabel>
                <Input
                  value={profileData.address}
                  onChange={(e) =>
                    setProfileData({ ...profileData, address: e.target.value })
                  }
                />
              </FormControl>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <FormControl sx={{ flex: 1 }}>
                  <FormLabel>City</FormLabel>
                  <Input
                    value={profileData.city}
                    onChange={(e) =>
                      setProfileData({ ...profileData, city: e.target.value })
                    }
                  />
                </FormControl>
                <FormControl sx={{ flex: 1 }}>
                  <FormLabel>State</FormLabel>
                  <Input
                    value={profileData.state}
                    onChange={(e) =>
                      setProfileData({ ...profileData, state: e.target.value })
                    }
                  />
                </FormControl>
                <FormControl sx={{ width: 150 }}>
                  <FormLabel>Zip Code</FormLabel>
                  <Input
                    value={profileData.zipCode}
                    onChange={(e) =>
                      setProfileData({ ...profileData, zipCode: e.target.value })
                    }
                  />
                </FormControl>
              </Box>
              <Button sx={{ alignSelf: 'flex-start' }}>Save Address</Button>
            </Box>
          </Card>
        </TabPanel>

        <TabPanel value={2}>
          <Card sx={{ p: 3 }}>
            <Typography level="h3" sx={{ mb: 3 }}>
              Change Password
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControl>
                <FormLabel>Current Password</FormLabel>
                <Input type="password" />
              </FormControl>
              <FormControl>
                <FormLabel>New Password</FormLabel>
                <Input type="password" />
              </FormControl>
              <FormControl>
                <FormLabel>Confirm New Password</FormLabel>
                <Input type="password" />
              </FormControl>
              <Button sx={{ alignSelf: 'flex-start' }}>Update Password</Button>
            </Box>
          </Card>
        </TabPanel>
      </Tabs>
    </Box>
  );
};

export default Account;

