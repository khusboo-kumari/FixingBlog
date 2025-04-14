import React from 'react'
import { Box, Card, Stack, Text, Select } from '@sanity/ui'

const SetMetaDescriptionWordLimit = () => {
  return (
    <Card padding={4}>
      <Stack space={4}>
        <Text size={2} weight="semibold">Set Word Limit That You Plan To Generate</Text>
        <Box>
          <Select
            fontSize={2}
            padding={3}
            space={3}
          >
            <option value="">Select your plan</option>
            <option value="300-400">300-400 words</option>
            <option value="200-300">200-300 words</option>
            <option value="400-500">400-500 words</option>
            <option value="500+">&gt;500 words</option>
          </Select>
        </Box>
      </Stack>
    </Card>
  )
}

export default SetMetaDescriptionWordLimit 