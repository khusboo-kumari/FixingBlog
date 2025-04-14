import { StructureBuilder } from 'sanity/desk'
import { FiFileText, FiUsers, FiTag, FiList, FiCpu, FiImage } from 'react-icons/fi'
import BatchCreatePosts from '../components/BatchCreatePosts'
import GeneratePostsWithAI from '../components/GeneratePostsWithAI'
import AllPostsTable from '../components/AllPostsTable'

export default (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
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
                .child(
                  S.component()
                    .title('All Posts')
                    .component(AllPostsTable)
                ),
              S.listItem()
                .title('Add Batch Posts')
                .icon(FiList)
                .child(
                  S.component()
                    .title('Batch Create Posts')
                    .component(BatchCreatePosts)
                ),
              S.listItem()
                .title('Generate Posts with AI')
                .icon(FiCpu)
                .child(
                  S.component()
                    .title('Generate Posts with AI')
                    .component(GeneratePostsWithAI)
                )
            ])
        ),
      S.listItem()
        .title('Authors')
        .icon(FiUsers)
        .child(S.documentTypeList('author')),
      S.listItem()
        .title('Categories')
        .icon(FiTag)
        .child(S.documentTypeList('category')),
      S.listItem()
        .title('Logo')
        .icon(FiImage)
        .child(S.documentTypeList('logo'))
    ]) 