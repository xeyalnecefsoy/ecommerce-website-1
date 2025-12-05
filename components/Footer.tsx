export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800">
      <div className="container-padding py-6 text-sm text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} Orange Shop. All rights reserved.
      </div>
    </footer>
  );
}
