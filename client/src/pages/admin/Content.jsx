import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Table,
  Typography,
  Input,
  IconButton,
  Modal,
  ModalDialog,
  ModalClose,
  FormControl,
  FormLabel,
  Textarea,
  Select,
  Option,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  Sheet,
  Alert,
} from '@mui/joy';
import { Add, Edit, Delete, Search } from '@mui/icons-material';

const Content = () => {
  const [staticPages, setStaticPages] = useState([
    {
      id: 1,
      title: 'About Us',
      slug: 'about-us',
      content: 'We are a leading mattress and pillow retailer...',
      status: 'published',
    },
    {
      id: 2,
      title: 'Privacy Policy',
      slug: 'privacy-policy',
      content: 'Your privacy is important to us...',
      status: 'published',
    },
    {
      id: 3,
      title: 'Terms of Service',
      slug: 'terms-of-service',
      content: 'By using our website, you agree to...',
      status: 'draft',
    },
  ]);

  const [faqs, setFaqs] = useState([
    {
      id: 1,
      question: 'What is the return policy?',
      answer: 'We offer a 100-night trial period...',
      category: 'Returns',
      order: 1,
    },
    {
      id: 2,
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 5-7 business days...',
      category: 'Shipping',
      order: 2,
    },
    {
      id: 3,
      question: 'Do you offer warranties?',
      answer: 'Yes, all our mattresses come with a 10-year warranty...',
      category: 'Warranty',
      order: 3,
    },
  ]);

  const [openPageModal, setOpenPageModal] = useState(false);
  const [openFaqModal, setOpenFaqModal] = useState(false);
  const [editingPage, setEditingPage] = useState(null);
  const [editingFaq, setEditingFaq] = useState(null);
  const [pageFormData, setPageFormData] = useState({
    title: '',
    slug: '',
    content: '',
    status: 'draft',
  });
  const [faqFormData, setFaqFormData] = useState({
    question: '',
    answer: '',
    category: 'General',
    order: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [alert, setAlert] = useState(null);

  const handleOpenPageModal = (page = null) => {
    if (page) {
      setEditingPage(page);
      setPageFormData(page);
    } else {
      setEditingPage(null);
      setPageFormData({
        title: '',
        slug: '',
        content: '',
        status: 'draft',
      });
    }
    setOpenPageModal(true);
  };

  const handleOpenFaqModal = (faq = null) => {
    if (faq) {
      setEditingFaq(faq);
      setFaqFormData(faq);
    } else {
      setEditingFaq(null);
      setFaqFormData({
        question: '',
        answer: '',
        category: 'General',
        order: '',
      });
    }
    setOpenFaqModal(true);
  };

  const handleSavePage = () => {
    if (editingPage) {
      setStaticPages(
        staticPages.map((p) =>
          p.id === editingPage.id ? { ...pageFormData, id: editingPage.id } : p
        )
      );
      setAlert({ type: 'success', message: 'Page updated successfully!' });
    } else {
      const newPage = {
        ...pageFormData,
        id: staticPages.length + 1,
      };
      setStaticPages([...staticPages, newPage]);
      setAlert({ type: 'success', message: 'Page created successfully!' });
    }
    setOpenPageModal(false);
    setTimeout(() => setAlert(null), 3000);
  };

  const handleSaveFaq = () => {
    if (editingFaq) {
      setFaqs(
        faqs.map((f) =>
          f.id === editingFaq.id
            ? { ...faqFormData, id: editingFaq.id, order: parseInt(faqFormData.order) }
            : f
        )
      );
      setAlert({ type: 'success', message: 'FAQ updated successfully!' });
    } else {
      const newFaq = {
        ...faqFormData,
        id: faqs.length + 1,
        order: parseInt(faqFormData.order),
      };
      setFaqs([...faqs, newFaq]);
      setAlert({ type: 'success', message: 'FAQ created successfully!' });
    }
    setOpenFaqModal(false);
    setTimeout(() => setAlert(null), 3000);
  };

  const handleDeletePage = (id) => {
    if (window.confirm('Are you sure you want to delete this page?')) {
      setStaticPages(staticPages.filter((p) => p.id !== id));
      setAlert({ type: 'success', message: 'Page deleted successfully!' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const handleDeleteFaq = (id) => {
    if (window.confirm('Are you sure you want to delete this FAQ?')) {
      setFaqs(faqs.filter((f) => f.id !== id));
      setAlert({ type: 'success', message: 'FAQ deleted successfully!' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const filteredPages = staticPages.filter((page) =>
    page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      {alert && (
        <Alert color={alert.type} sx={{ mb: 2 }} onClose={() => setAlert(null)}>
          {alert.message}
        </Alert>
      )}
      <Typography level="h1" sx={{ mb: 3 }}>
        Content Management
      </Typography>

      <Tabs defaultValue={0}>
        <TabList>
          <Tab>Static Pages</Tab>
          <Tab>FAQs</Tab>
        </TabList>

        <TabPanel value={0}>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Input
              placeholder="Search pages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              startDecorator={<Search />}
              sx={{ maxWidth: 400 }}
            />
            <Button variant="solid" startDecorator={<Add />} onClick={() => handleOpenPageModal()}>
              Add Page
            </Button>
          </Box>
          <Card>
            <Sheet sx={{ overflow: 'auto' }}>
              <Table sx={{ '& tr > *': { textAlign: 'left' } }}>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Slug</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPages.map((page) => (
                    <tr key={page.id}>
                      <td>{page.title}</td>
                      <td>{page.slug}</td>
                      <td>{page.status}</td>
                      <td>
                        <IconButton
                          variant="soft"
                          color="primary"
                          size="sm"
                          onClick={() => handleOpenPageModal(page)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          variant="soft"
                          color="danger"
                          size="sm"
                          onClick={() => handleDeletePage(page.id)}
                          sx={{ ml: 1 }}
                        >
                          <Delete />
                        </IconButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Sheet>
          </Card>
        </TabPanel>

        <TabPanel value={1}>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Input
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              startDecorator={<Search />}
              sx={{ maxWidth: 400 }}
            />
            <Button variant="solid" startDecorator={<Add />} onClick={() => handleOpenFaqModal()}>
              Add FAQ
            </Button>
          </Box>
          <Card>
            <Sheet sx={{ overflow: 'auto' }}>
              <Table sx={{ '& tr > *': { textAlign: 'left' } }}>
                <thead>
                  <tr>
                    <th>Question</th>
                    <th>Category</th>
                    <th>Order</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFaqs.map((faq) => (
                    <tr key={faq.id}>
                      <td>{faq.question}</td>
                      <td>{faq.category}</td>
                      <td>{faq.order}</td>
                      <td>
                        <IconButton
                          variant="soft"
                          color="primary"
                          size="sm"
                          onClick={() => handleOpenFaqModal(faq)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          variant="soft"
                          color="danger"
                          size="sm"
                          onClick={() => handleDeleteFaq(faq.id)}
                          sx={{ ml: 1 }}
                        >
                          <Delete />
                        </IconButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Sheet>
          </Card>
        </TabPanel>
      </Tabs>

      {/* Page Modal */}
      <Modal open={openPageModal} onClose={() => setOpenPageModal(false)}>
        <ModalDialog sx={{ maxWidth: 700, maxHeight: '90vh', overflow: 'auto' }}>
          <ModalClose />
          <Typography level="h2" sx={{ mb: 2 }}>
            {editingPage ? 'Edit Page' : 'Add New Page'}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl>
              <FormLabel>Title</FormLabel>
              <Input
                value={pageFormData.title}
                onChange={(e) => setPageFormData({ ...pageFormData, title: e.target.value })}
                required
              />
            </FormControl>
            <FormControl>
              <FormLabel>Slug</FormLabel>
              <Input
                value={pageFormData.slug}
                onChange={(e) =>
                  setPageFormData({
                    ...pageFormData,
                    slug: e.target.value.toLowerCase().replace(/\s+/g, '-'),
                  })
                }
                required
              />
            </FormControl>
            <FormControl>
              <FormLabel>Content</FormLabel>
              <Textarea
                value={pageFormData.content}
                onChange={(e) => setPageFormData({ ...pageFormData, content: e.target.value })}
                minRows={10}
                required
              />
            </FormControl>
            <FormControl>
              <FormLabel>Status</FormLabel>
              <Select
                value={pageFormData.status}
                onChange={(e, value) => setPageFormData({ ...pageFormData, status: value })}
              >
                <Option value="draft">Draft</Option>
                <Option value="published">Published</Option>
              </Select>
            </FormControl>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
              <Button variant="outlined" onClick={() => setOpenPageModal(false)}>
                Cancel
              </Button>
              <Button variant="solid" onClick={handleSavePage}>
                {editingPage ? 'Update' : 'Create'}
              </Button>
            </Box>
          </Box>
        </ModalDialog>
      </Modal>

      {/* FAQ Modal */}
      <Modal open={openFaqModal} onClose={() => setOpenFaqModal(false)}>
        <ModalDialog sx={{ maxWidth: 600 }}>
          <ModalClose />
          <Typography level="h2" sx={{ mb: 2 }}>
            {editingFaq ? 'Edit FAQ' : 'Add New FAQ'}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl>
              <FormLabel>Question</FormLabel>
              <Input
                value={faqFormData.question}
                onChange={(e) => setFaqFormData({ ...faqFormData, question: e.target.value })}
                required
              />
            </FormControl>
            <FormControl>
              <FormLabel>Answer</FormLabel>
              <Textarea
                value={faqFormData.answer}
                onChange={(e) => setFaqFormData({ ...faqFormData, answer: e.target.value })}
                minRows={4}
                required
              />
            </FormControl>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Category</FormLabel>
                <Select
                  value={faqFormData.category}
                  onChange={(e, value) => setFaqFormData({ ...faqFormData, category: value })}
                >
                  <Option value="General">General</Option>
                  <Option value="Shipping">Shipping</Option>
                  <Option value="Returns">Returns</Option>
                  <Option value="Warranty">Warranty</Option>
                  <Option value="Products">Products</Option>
                </Select>
              </FormControl>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Display Order</FormLabel>
                <Input
                  type="number"
                  value={faqFormData.order}
                  onChange={(e) => setFaqFormData({ ...faqFormData, order: e.target.value })}
                  required
                />
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
              <Button variant="outlined" onClick={() => setOpenFaqModal(false)}>
                Cancel
              </Button>
              <Button variant="solid" onClick={handleSaveFaq}>
                {editingFaq ? 'Update' : 'Create'}
              </Button>
            </Box>
          </Box>
        </ModalDialog>
      </Modal>
    </Box>
  );
};

export default Content;

