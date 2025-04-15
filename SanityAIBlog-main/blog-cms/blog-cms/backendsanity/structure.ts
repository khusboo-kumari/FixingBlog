import { StructureBuilder } from 'sanity/desk'
import { FiFileText, FiUsers, FiTag, FiImage, FiSettings, FiList, FiCpu } from 'react-icons/fi'
import BatchCreatePostsComponent from './components/BatchCreatePosts'
import GeneratePostsWithAIComponent from './components/GeneratePostsWithAI'

export default (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // Posts Section with sub-features
      S.listItem()
        .title('Posts')
        .icon(FiFileText)
        .child(
          S.list()
            .title('Posts')
            .items([
              S.listItem()
                .title('All Posts')
                .icon(FiFileText)
                .child(S.documentTypeList('post')),
              S.listItem()
                .title('Add Batch Posts')
                .icon(FiList)
                .child(
                  S.component(BatchCreatePostsComponent)
                    .title('Add Batch Posts')
                ),
              S.listItem()
                .title('Generate Posts with AI')
                .icon(FiCpu)
                .child(
                  S.component(GeneratePostsWithAIComponent)
                    .title('Generate Posts with AI')
                )
            ])
        ),

      // Regular document types
      S.documentTypeListItem('author')
        .title('Authors')
        .icon(FiUsers),
      S.documentTypeListItem('category')
        .title('Categories')
        .icon(FiTag),

      // Settings Section
      S.listItem()
        .title('Settings')
        .icon(FiSettings)
        .child(
          S.list()
            .title('Settings')
            .items([
              S.listItem()
                .title('Set Blog Text Word Limit')
                .icon(FiSettings)
                .child(
                  S.document()
                    .schemaType('setBlogTextWordLimit')
                    .documentId('setBlogTextWordLimit')
                ),
              S.listItem()
                .title('Set Meta Title Word Limit')
                .icon(FiSettings)
                .child(
                  S.document()
                    .schemaType('setMetaTitleWordLimit')
                    .documentId('setMetaTitleWordLimit')
                ),
              S.listItem()
                .title('Set Meta Description Word Limit')
                .icon(FiSettings)
                .child(
                  S.document()
                    .schemaType('setMetaDescriptionWordLimit')
                    .documentId('setMetaDescriptionWordLimit')
                ),
              S.documentTypeListItem('logo')
                .title('Logo')
                .icon(FiImage)
            ])
        )
    ]) 