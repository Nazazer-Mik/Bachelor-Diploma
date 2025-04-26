export interface PageConfig {
  pageNumber: number;
  pageSize: number; // Results by page
  search: string;
}

export default class PageDTO {
  pageNumber: number;
  pageSize: number; // Results by page
  search: string;

  constructor(params: any) {
    this.pageNumber = params.pageNumber;
    this.pageSize = params.pageSize;
    this.search = params.search;
  }

  getPageProps() {
    return { ...this };
  }
}
