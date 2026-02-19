import { Box, Button } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

export function TestUI() {
    return <Box>
        <Button variant="contained" startIcon={<DeleteIcon />} color="error">Delete</Button>
        
    </Box>
}